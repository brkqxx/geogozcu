// Misafir bildirimi (Supabase Edge Function): hesap açmadan, QR afişten gelen ziyaretçinin bildirimini alır.
// Güvenlik: alanlar tek tek denetlenir, fotoğraflar yalnız JPEG kabul edilir, IP başına saatte 5 bildirim,
// banlı IP/cihaz engellenir. Misafir bildirimi doğrudan yayına girmez: yönetici panelinde "İncelenecek"e düşer.
import { createClient } from 'npm:@supabase/supabase-js@2';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-device-id',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const CATS = ['fire', 'urgent', 'flood', 'waste', 'infra', 'road', 'other'];
const TEXT_FIELDS = ['subcategory', 'vegetation', 'edge_distance', 'slope', 'water_source', 'flood_drain', 'waste_type', 'waste_amount',
  'road_size', 'road_depth', 'road_position', 'road_traffic', 'urgent_flow', 'urgent_since', 'structures', 'district', 'neighborhood', 'address'];
const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '') || null;

function jpeg(b64: unknown): Uint8Array | null {
  if (typeof b64 !== 'string' || b64.length > 4_000_000) return null; // ~3 MB
  try {
    const bin = atob(b64.replace(/^data:image\/jpeg;base64,/, ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out[0] === 0xff && out[1] === 0xd8 ? out : null;
  } catch { return null; }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'POST bekleniyor' }, 405);

  // deno-lint-ignore no-explicit-any
  let b: any;
  try { b = await req.json(); } catch { return json({ error: 'Geçersiz istek' }, 400); }

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const ip = (req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'bilinmiyor';
  const device = (req.headers.get('x-device-id') || '').replace(/[^A-Za-z0-9-]/g, '').slice(0, 64) || null;

  // banlı IP / cihaz
  const now = new Date().toISOString();
  const { data: bans } = await admin.from('bans').select('ip, device_id').is('lifted_at', null).or(`expires_at.is.null,expires_at.gt.${now}`);
  if ((bans || []).some((x) => x.ip === ip || (device && x.device_id === device)))
    return json({ error: 'Bu cihaz veya bağlantı kısıtlanmış.' }, 403);

  // hız sınırı: IP başına saatte 5 misafir bildirimi
  const since = new Date(Date.now() - 3600e3).toISOString();
  const { count } = await admin.from('rpc_throttle').select('id', { count: 'exact', head: true })
    .eq('ip', ip).eq('fn', 'misafir_bildirim').gte('created_at', since);
  if ((count || 0) >= 5) return json({ error: 'Bu bağlantıdan çok fazla bildirim gönderildi. Biraz sonra tekrar dene ya da hesap aç.' }, 429);

  // alanlar
  const lat = Number(b.lat), lng = Number(b.lng);
  if (!(lat > 37.7 && lat < 39.5 && lng > 26.1 && lng < 28.6)) return json({ error: 'Konum İzmir dışında, şu an desteklenmiyor.' }, 400);
  if (!CATS.includes(b.category)) return json({ error: 'Kategori geçersiz.' }, 400);
  const name = str(b.observer_name, 80);
  if (!name || name.length < 2) return json({ error: 'Ad soyad yaz.' }, 400);
  const observed = new Date(b.observed_at);
  if (isNaN(+observed) || +observed > Date.now() + 600e3) return json({ error: 'Gözlem tarihi geçersiz.' }, 400);
  const photos = Array.isArray(b.photos) ? b.photos.slice(0, 3) : [];
  if (!photos.length) return json({ error: 'En az bir fotoğraf ekle.' }, 400);

  // misafir hesabı (bir kez oluşturulur, kimliği app_settings'te)
  let guestId: string | null = null;
  const { data: set } = await admin.from('app_settings').select('value').eq('key', 'guest_user_id').maybeSingle();
  if (set && set.value && typeof set.value.id === 'string') guestId = set.value.id;
  if (!guestId) {
    const pass = crypto.randomUUID() + crypto.randomUUID();
    const { data: u, error } = await admin.auth.admin.createUser({ email: 'misafir@geogozcu.invalid', password: pass, email_confirm: true, user_metadata: { username: 'Misafir' } });
    if (error || !u.user) return json({ error: 'Misafir hesabı hazırlanamadı.' }, 500);
    guestId = u.user.id;
    await admin.from('app_settings').upsert({ key: 'guest_user_id', value: { id: guestId } });
  }

  await admin.from('rpc_throttle').insert({ ip, fn: 'misafir_bildirim' });

  // fotoğraflar
  const paths: string[] = [], uploaded: string[] = [];
  for (const p of photos) {
    const full = jpeg(p && p.full), thumb = jpeg(p && p.thumb);
    if (!full) { await admin.storage.from('report-photos').remove(uploaded); return json({ error: 'Fotoğraf okunamadı (JPEG olmalı).' }, 400); }
    const base = guestId + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
    let path = base + '.jpg';
    if (thumb) {
      const t = await admin.storage.from('report-photos').upload(base + '.k.jpg', thumb, { contentType: 'image/jpeg' });
      if (!t.error) { uploaded.push(base + '.k.jpg'); path = base + '.t.jpg'; }
    }
    const up = await admin.storage.from('report-photos').upload(path, full, { contentType: 'image/jpeg' });
    if (up.error) { await admin.storage.from('report-photos').remove(uploaded); return json({ error: 'Fotoğraf yüklenemedi.' }, 500); }
    uploaded.push(path); paths.push(path);
  }

  const row: Record<string, unknown> = {
    user_id: guestId, username: 'Misafir', observer_name: name, observed_at: observed.toISOString(),
    lat, lng, status: 'pending', flag_reason: 'Misafir bildirimi (QR afiş) · yönetici onayı bekliyor',
    source: 'misafir', source_ref: str(b.campaign, 40),
    photo_paths: paths, photo_path: paths[0], category: b.category,
    categories: Array.isArray(b.categories) ? b.categories.filter((c: unknown) => CATS.includes(c as string)).slice(0, 7) : [b.category],
    risks: Array.isArray(b.risks) ? b.risks.filter((x: unknown) => typeof x === 'string').map((x: string) => x.slice(0, 40)).slice(0, 30) : [],
    access_score: Number.isInteger(b.access_score) && b.access_score >= 0 && b.access_score <= 5 ? b.access_score : null,
    risk_score: Number.isInteger(b.risk_score) && b.risk_score >= 0 && b.risk_score <= 100 ? b.risk_score : null,
    notes: str(b.notes, 1000),
  };
  for (const f of TEXT_FIELDS) row[f] = str(b[f], f === 'address' ? 200 : 80);

  const { data, error } = await admin.from('reports').insert(row).select('id, status, flag_reason').single();
  if (error) { await admin.storage.from('report-photos').remove(uploaded); return json({ error: 'Kaydedilemedi: ' + error.message }, 500); }
  return json({ ok: true, id: data.id, status: data.status, flag_reason: data.flag_reason });
});
