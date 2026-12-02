-- guncelleme18: misafir (girişsiz) bildirim ve oy — QR afiş kampanyası için
-- 1) Misafir bildirimleri "misafir-bildirim" sunucu fonksiyonu (service_role) ekler; temizleyici tetikleyici buna dokunmaz.
-- 2) Misafir oyları ayrı tabloda (guest_votes), cihaz kimliğiyle tekilleşir; IP başına hız sınırı var.
-- 3) Misafir bildirimleri lider tablosuna girmez.

-- 1) reports_sanitize: yönetici ve sunucu fonksiyonu (service_role) kendi alanlarını kendisi belirler
create or replace function public.reports_sanitize()
returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  if public.is_admin() or coalesce(auth.role(), '') = 'service_role' then return new; end if;
  new.user_id      := auth.uid();
  new.username     := (select username from public.profiles where id = auth.uid());
  new.created_at   := now();
  new.admin_note   := null;
  new.reviewed_at  := null;
  new.resolved_at  := null;
  new.resolved_by  := null;
  new.fix_flagged_at := null;
  new.flag_reason  := null;
  new.source       := null;
  new.source_ref   := null;
  if new.status is distinct from 'pending' then new.status := 'approved'; end if;
  if new.observed_at is null or new.observed_at > now() + interval '10 minutes' then
    new.observed_at := now();
  end if;
  return new;
end; $$;

-- 2) misafir oyları
create table if not exists public.guest_votes (
  report_id uuid not null references public.reports(id) on delete cascade,
  voter text not null check (voter ~ '^[A-Za-z0-9-]{16,64}$'),
  vote smallint not null check (vote in (-1, 1)),
  ip text,
  created_at timestamptz not null default now(),
  primary key (report_id, voter)
);
alter table public.guest_votes enable row level security;
revoke all on public.guest_votes from anon, authenticated;
grant select, delete on public.guest_votes to authenticated;
drop policy if exists "misafir oy yonetici" on public.guest_votes;
create policy "misafir oy yonetici" on public.guest_votes for select to authenticated using (public.is_admin());
drop policy if exists "misafir oy sil yonetici" on public.guest_votes;
create policy "misafir oy sil yonetici" on public.guest_votes for delete to authenticated using (public.is_admin());

-- oy ver / değiştir / geri al (p_vote = 0). Cihaz kimliği tarayıcıda rastgele üretilir.
create or replace function public.guest_vote(p_report uuid, p_device text, p_vote smallint)
returns void language plpgsql security definer set search_path to 'public' as $$
declare v_ip text := coalesce(public.req_ip(), 'bilinmiyor');
begin
  if p_device !~ '^[A-Za-z0-9-]{16,64}$' or p_vote not in (-1, 0, 1) then
    raise exception 'Geçersiz oy.' using errcode = 'P0001';
  end if;
  delete from public.rpc_throttle where created_at < now() - interval '1 day';
  if (select count(*) from public.rpc_throttle where ip = v_ip and fn = 'guest_vote'
      and created_at > now() - interval '10 minutes') >= 30 then
    raise exception 'Çok fazla oy verildi. Biraz sonra tekrar dene.' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.bans b where b.ip = v_ip and public.ban_active(b)) then
    raise exception 'Bu bağlantı kısıtlanmış.' using errcode = 'P0001';
  end if;
  if not exists (select 1 from public.reports where id = p_report and status = 'approved' and resolved_at is null) then
    raise exception 'Bu bildirim oylamaya açık değil.' using errcode = 'P0001';
  end if;
  insert into public.rpc_throttle (ip, fn) values (v_ip, 'guest_vote');
  if p_vote = 0 then
    delete from public.guest_votes where report_id = p_report and voter = p_device;
  else
    insert into public.guest_votes (report_id, voter, vote, ip) values (p_report, p_device, p_vote, v_ip)
      on conflict (report_id, voter) do update set vote = excluded.vote, created_at = now();
  end if;
end; $$;
revoke all on function public.guest_vote(uuid, text, smallint) from public;
grant execute on function public.guest_vote(uuid, text, smallint) to anon, authenticated;

-- oy sayıları: üyeler + misafirler
create or replace function public.vote_counts()
returns table(report_id uuid, fixed integer, still integer, my_vote smallint)
language sql stable security definer set search_path to 'public' as $$
  select v.report_id, count(*) filter (where v.vote = 1)::int, count(*) filter (where v.vote = -1)::int,
         max(v.vote) filter (where v.mine)::smallint
  from (select report_id, vote, user_id = auth.uid() as mine from public.report_votes
        union all
        select report_id, vote, false from public.guest_votes) v
  group by v.report_id
$$;

-- "düzelmiş" eşiği iki tabloyu birlikte sayar
create or replace function public.trg_vote_check()
returns trigger language plpgsql security definer set search_path to 'public' as $$
declare rid uuid := coalesce(new.report_id, old.report_id); f int; s int; r public.reports;
begin
  select count(*) filter (where vote = 1), count(*) filter (where vote = -1) into f, s
  from (select vote from public.report_votes where report_id = rid
        union all select vote from public.guest_votes where report_id = rid) x;
  select * into r from public.reports where id = rid;
  if r.id is null then return null; end if;
  if f >= 3 and f::numeric / (f + s) >= 0.6 and r.resolved_at is null then
    if r.fix_flagged_at is null then
      update public.reports set fix_flagged_at = now() where id = rid;
      insert into public.notifications (user_id, title, body, kind, link)
      select p.id, 'Bir sorun düzelmiş olabilir 🔧',
        coalesce(r.district, '') || ' · ' || f || ' kişi “düzelmiş”, ' || s || ' kişi “hâlâ var” dedi. İnceleyip kaldırabilirsin.',
        'warning', '#/yonetici'
      from public.profiles p where p.is_admin;
    end if;
  elsif r.fix_flagged_at is not null then
    update public.reports set fix_flagged_at = null where id = rid;
  end if;
  return null;
end; $$;
drop trigger if exists guest_votes_check on public.guest_votes;
create trigger guest_votes_check after insert or update or delete on public.guest_votes
  for each row execute function public.trg_vote_check();

-- 3) lider tablosu misafir bildirimlerini saymaz
do $$
declare d text;
begin
  select pg_get_functiondef('public.leaderboard(text,text,integer)'::regprocedure) into d;
  if position('source is distinct from ''import''' in d) > 0 then
    execute replace(d, 'source is distinct from ''import''', 'coalesce(source, '''') not in (''import'', ''misafir'')');
  end if;
end $$;
