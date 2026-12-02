# GeoGözcü — Gaziemir'in dijital yangın gözcüsü (EGEV 100. Yıl Anadolu Lisesi TÜBİTAK)

Canlı site: **https://geogozcu.pages.dev**

---

## SÜRÜM 64 — "67 kid mode" sürprizi (3 Aralık 2026)
- Giriş formunda e-posta yerine `6767`, şifre `6767` yazılınca 6,7 saniyelik "67 kid mode on" açılır: ekran ve düğmeler sallanır,
  ortada dev "67" çıkar. Sunucuya istek gitmez, kimse giriş yapmaz; az hareket tercihinde yalnız yazı görünür.
- Giriş sayfasında tekrar eden "yöneticiler de buradan girer" cümlesi sadeleşti.
- **Akıcılık:** arka plan bulanıklaştırma (backdrop-filter) kaldırıldı (yüzeyler zaten opak); ana sayfanın kaydırma animasyonları
  başka sayfadayken kapatılıyor. Yavaşlatılmış telefonda (4x işlemci) kaydırma: Liderler 22 → 90, Harita 22 → 80, Proje 15 → 38,
  ana sayfa 22 → 50 kare/sn; Proje, Harita ve Liderler'de uzun donma kalmadı.
- Depodan yerel geliştirme ayarı `.claude/` çıkarıldı (.gitignore'da).

## SÜRÜM 63 — QR afiş kampanyası, girişsiz bildirim/oy, yeni ana sayfa (2 Aralık 2026)
- **Girişsiz (misafir) bildirim:** "Riskli alan bildir" artık giriş istemez. Misafir bildirimi `misafir-bildirim` sunucu fonksiyonuna gider
  (alan denetimi, yalnız JPEG, IP başına saatte 5 bildirim, ban kontrolü) ve **yönetici onayından sonra** yayına girer;
  panelde "Misafir bildirimi (QR afiş)" sebebiyle "İncelenecek"e düşer. Misafir bildirimleri lider tablosuna girmez.
- **Girişsiz oy:** "Düzelmiş / Hâlâ var" oyu misafirler için `guest_vote` ile (cihaz başına bir oy, IP başına 10 dakikada 30).
  Oy sayıları ve "düzelmiş olabilir" uyarısı üyelerin ve misafirlerin oylarını birlikte sayar. Veritabanı: `guncelleme18.sql`.
- **QR afiş:** `https://geogozcu.pages.dev/?qr=afis` doğrudan bildirim formunu açar. `afis.html` yazdırılabilir A4 afiş;
  QR kodu `media/qr-bildir.svg` / `.png` (araclar'daki `qrcode` paketiyle üretildi). Proje sayfasında "QR afiş kampanyası" bölümü.
- **GitHub:** Proje sayfasının sonunda "Projeyi indir · GitHub" (depo, ZIP indirme, sürüm geçmişi).
- **Açık kaynak ve topluluk:** Proje sayfasının başında "Unutma: her şey açık kaynak." bandı (GitHub), Liderler sayfasında
  "Puan için değil, mahallen için." bandı, alt bilgide GitHub bağlantısı. Discord düğmeleri `config.js` içindeki `DISCORD_URL`
  doldurulunca görünür (boşken gizli).
- **Yeni tasarım, bütün sitede tek renk ailesi:** sıcak kağıt zemin (#F4F2EB), orman yeşilleri, tek vurgu rengi kor turuncusu (#C8501E);
  başlıklar Fraunces serif (yerel yazı tipi). Tema `style.css` sonundaki "TEMA" katmanında; harita, proje, liderler, bildir, giriş,
  ayarlar ve yönetici paneli aynı değişkenleri kullanır, koyu tema dahil. Üst çubuk her sayfada aynı ve opak (geçişte zıplamaz).
- **Ana sayfa yeniden:** tam ekran film girişi, maskeden yükselen başlık, canlı sayılar (veritabanından), gerçek harita ekran görüntüsü
  (`media/harita-ekran.jpg`, kaydırdıkça düzleşir), 3 adım, QR afiş bölümü, risk türleri listesi, son çağrı. Animasyonlar kaydırmaya bağlı
  (yalnız transform/opacity); az hareket ve hafif modda kapalı. Çıkartma/eğik kart/emoji gibi süsler kaldırıldı.
- Yönetici menüsündeki ve liderler kategori düğmelerindeki emojiler yerine sade renk noktaları.
- **Hata düzeltmeleri:**
  - Sayfalar arasında her geçişte bütün giriş animasyonları baştan oynuyordu; artık her sayfa oturumda bir kez.
  - Proje sayfasında içindekiler bağlantısıyla/hızlı kaydırınca bölümler görünmez kalıyordu (ScrollTrigger konumu eskiyordu);
    IntersectionObserver'a geçildi.
  - Üstteki ince yükleme çizgisi her sayfa geçişinde yanıp sönüyordu; artık yalnız yükleme 600 ms'yi aşarsa görünür.
  - `body` arka planındaki `background-attachment:fixed` her kaydırmada sayfayı yeniden boyatıyordu; sabit katmana taşındı.
- **Videolar ve sesler:** Proje ve harita videoları yeni tasarımla yeniden kaydedildi; anlatım ElevenLabs "Ömer – Calm, Natural and Young"
  sesiyle (eleven_v4), marka adı "Geo Gözcü" diye okunur. Proje videosuna QR/girişsiz bildirim sahnesi eklendi. Sitedeki sesli
  tanıtım turunun 11 sesi (`media/tur/`) de aynı sesle yenilendi. Kayıttan önce sayfa bir kez kaydırılıp ısıtılıyor (ilk sahne takılmasın).
- **Araçlar:** `araclar/package.json` artık `playwright-core` ve `qrcode` içerir
  (eskiden kayıtlı olmayan `playwright-core` her `npm install`'da siliniyordu).

## SÜRÜM 57–62 — sade arayüz ve ana sayfa denemeleri (30 Kasım 2026, ChatGPT Codex ile)
Codex bu sürümleri GitHub'a gönderdi ama README'ye not düşmemişti; özet:
- Ana sayfa başlığı "Riski yangından önce gör.", düğme "Canlı haritayı keşfet"; kor parçacıkları, dönen ölçüt halkası ve kayan şerit
  kaldırılıp "Sahadan haritaya" bölümü eklendi (sürüm 63'te ana sayfa yeniden tasarlandı).
- Kategori etiketleri haritayı o kategoriye süzerek açar. Emojiler yerine çizgi simgeler (ayarlar menüsü), "Göster" yazılı şifre düğmesi.
- Harita şeridi: "mahalle sayısı / ortanca puan". Ana sayfa göstergesi yüklenirken/hata olunca bunu yazar.
- Açılış ekranının tekrar tekrar gelmesi düzeltildi. Service worker: CSS/JS önce ağdan (eski kopyada takılmasın); yeni sürümde
  sayfanın kendiliğinden yenilenmesi kaldırıldı.

## SÜRÜM 55–56 — sokak görünümü (10 Kasım 2026)
- **Sokak görünümü:** her bildirimde, konuma en yakın Google Street View fotoğrafını açan bağlantı (yeni sekme / Google Haritalar uygulaması). Anahtar gerekmez: Google'ın resmî "Maps URLs" biçimi. Görüntünün tarihi Google'a bağlıdır.
- v55'te denenen site içi 3B arazi görünümü v56'da kaldırıldı (istenen sokak seviyesi görüntüydü; kütüphanesi de silindi).
- **Anahtar yok:** depoda ve geçmişte yalnız Supabase'in herkese açık `anon` anahtarı bulunur.

## SÜRÜM 54 — sadeleştirme ve telefon düzeltmeleri (10 Kasım 2026)
- **Harita (telefon):** arama açıkken "Gaziemir / İzmir" düğmeleri kutunun önünde kalmıyor. "Nasıl kullanılır?" düğmesi haritadan kaldırıldı (harita videosu Proje sayfasında).
- **Bildirim ayrıntısı:** "Fotoğrafları düzenle" kartların üstüne binmiyor. Kök neden: telefonda bütün büyük düğmeler ekrana yapışıyordu; artık yalnız formdaki "Bildirimi gönder".
- **Üst çubuk:** ana sayfada film üstünde de aşağıda da aynı görünüm (aynı haplar, aynı turuncu düğme). Özel imleç noktası kaldırıldı (logonun üstünde leke gibi duruyordu).
- **Geçişler:** telefonda sayfa geçişi yalnız kısa bir belirme; hero yazısı tek blok solar, filmin karta küçülmesi yalnız fareli cihazda.

## SÜRÜM 53 — animasyonlar, fareyi takip eden daire, yeni videolar, öğrenci rehberi (8 Kasım 2026)
- **Animasyon kararı sitenin ayarında:** Windows'ta "animasyon efektleri" kapalıyken tarayıcı her siteye "az hareket" diyordu; site de filmi ve bütün kaydırma sahnelerini kapatıyordu. Artık üst menüdeki "Animasyonlar" ve Ayarlar → Görünüm belirler; eski ve yavaş cihazlarda hafif mod aynen çalışır.
- **Ana sayfa:** daire fareye eğilir ve kayar, ok imleci gösterir, alev ve ışık takip eder; gösterge kartı ve başlık da tepki verir (`sinema.js` → `pointerMotion`).
- **Videolar:** Proje videosu ve Harita videosu ayrı (`media/proje*.mp4`, `media/harita*.mp4`), Türkçe erkek sesi (Microsoft Ahmet, yapay ses), altyazı ve filigran. Harita sayfasında "Nasıl kullanılır?" düğmesi. Üretim: `araclar/videolar.js`.
- **Proje sayfası** metinleri güncellendi; Sınırlılıklar ve Öğrenciler için bölümleri eklendi.
- **Kaynak kod:** `BENI-ILK-OKU.md` öğrenci rehberi, dosyalarda ve grafik resimlerinde kaynak filigranı.

## SÜRÜM 51–52 — hareketli ana sayfa, renk tutarlılığı, güvenlik (4 Kasım 2026)
- **Ana sayfa (v51):** film kaydırınca yuvarlak köşeli karta küçülür, kor parçacıkları ve sıcak ışık; kaydırdıkça kelime kelime aydınlanan metin, kaydırmayla dönen ölçüt halkası, 3B açılan adım kartları, kaydırma hızına duyarlı şerit. Az hareket / hafif modda kapalı.
- **Renk (v52):** logo her yerde uygulama simgesiyle aynı (orman yeşili + turuncu alev). Birincil renk yeniden Ayarlar'daki vurgu rengi. Açık temada üst çubuk beyaz haplar; ana sayfada hero üstündeki açık gri şerit ve okunmayan logo yazısı düzeltildi. Harita paneli başlığı kesilmiyor, form kartlarındaki başlıklar kartın içinde, "uygulama gibi kullan" bandı düzgün.
- **Hata mesajı:** arka plandaki kısa ağ takılmaları artık "Bağlantı hatası" uyarısı çıkarmıyor (gerçek kopmada ayrı uyarı var).
- **Güvenlik (guncelleme17.sql):** fotoğraf/avatar kovalarında herkese açık dosya listeleme kapatıldı (fotoğraflar bağlantıyla görünmeye devam eder). E-postayla kodla girişte "bu e-postayla hesap yok" mesajı kaldırıldı (e-posta kayıtlı mı denenemez).

## SÜRÜM 50 — güvenlik, iPad, 50+ okunabilirlik, indirmeler (4 Kasım 2026)
- **Güvenlik (guncelleme16.sql):** `reports_aa_sanitize` tetikleyicisi yönetici olmayanların bildiriminde kullanıcı adı/kimliği, tarih, yönetici notu, durum ve kaynak alanlarını sunucuda zorlar (sahte ad/tarih/not enjekte edilemez). `activity_log` kullanıcı adı profilden gelir. anon/authenticated için TRUNCATE/TRIGGER/REFERENCES yetkileri kaldırıldı. CSV dışa aktarmada formül enjeksiyonu engellendi.
- **iPad:** iPadOS artık telefon/tablet arayüzü alır (eskiden masaüstü açılıyor, açılır pencere üst çubuğun altında kalıyordu). Fotoğraf büyütme ekrana sığar; masaüstü açılır penceresi haritanın dışına taşmaz.
- **Akıllı tahta:** fare olmayan büyük dokunmatik Windows/Linux ekranlarda hafif mod kendiliğinden açılır.
- **Ana sayfa videosu:** yeniden kodlandı (webm yuv420p — eskisi donanımda çözülemiyor, kasıyordu). Kaynak 720p; daha iyi kalite için 1080p+ yeni çekim gerekir.
- **50+ kullanıcılar:** Ayarlar'da *Yazı boyutu* (Normal/Büyük/Çok büyük), büyük dokunma alanları, daha okunur küçük yazılar.
- **Proje sayfası:** grafikler resim (PNG) olarak, veriler Excel (.xlsx) olarak indirilebilir; Türkiye CBS ve uydu araçları bölümü; geliştirme notu (EGEV 100. Yıl Anadolu Lisesi öğrenci projesi; arayüz ve kodlamada yardımcı olarak Claude Code ve Gemini kullanıldı).
- **Yönetici:** bildirim büyük görünümünde *Çözüldü / Reddet / Kalıcı olarak sil*; içe aktarmada örnek Excel şablonu; fotoğraf yükleme eski tarayıcılarda da çalışır (createImageBitmap yedekli).
- Derleme betikleri bilgisayardan bağımsız (sabit klasör yolu yok). Kaynak kod GitHub'da **herkese açık** depoda (brkqxx/geogozcu); içinde gizli anahtar yok (yalnız herkese açık anon anahtar).

## SÜRÜM 48–49 — ilk boyama ince ayarı (13 Ekim 2026)
- Yazı tipi tanımları (@font-face) `style.css`'in başında; ayrı `fonts/fonts.css` isteği yok (Lighthouse benzetiminde ilk boyamayı geciktiren ek engelleyici istek kalktı).
- `splash.js` gövdenin başında, açılış ekranının hemen ardından kalır: sona taşınan sürüm (v48) sırayla ölçülen A/B denemesinde ilk boyamayı ~140–240 ms geciktirdi (tarayıcı bütün sayfayı ayrıştırmadan boyamıyordu); v49'da geri alındı.
- Ölçüm notu: Lighthouse'un ana iş parçacığı süreleri bilgisayarın o anki yüküne göre değişir; sürümler aynı anda, Cloudflare'in her yayın için verdiği ayrı adreslerde sırayla karşılaştırılmalı.

## SÜRÜM 47 — Bildir düzeltmesi, performans, şifre yenileme sayfası, yeni tanıtım videosu (13 Ekim 2026)
- **Bildir haritası:** konum seçme haritasında Gaziemir/İzmir odak düğmeleri biçimsiz (siyah blok) çıkıp haritanın ortasını kapatıyordu; dokunma/tıklama haritaya ulaşmıyordu (kök neden: v43–44 cam kontrol stilleri yalnız ana haritaya `.map-wrap` ile bağlıydı). Artık iki harita aynı kontrol stilini kullanır (eski motorlar için `:is()` yerine düz seçici listesi); küçük haritada odak düğmeleri yalnız simge, uydu tarihi gizli, künye tek satır; kontrollerin kapladığı alan %30–34 → %9–17. Haritada "Riskli noktaya dokun" yönergesi, klavyeyle seçim (ok tuşları + Enter), "Bulunduğum konumu kullan" bekleme durumu ve nedene göre açık hata (izin yok / zaman aşımı / konum yok / https değil). Telefonda uyarı kutusu yapışkan "Gönder" düğmesinin üstünde çıkar.
- **Performans (eski Android, akıllı tahta):** görünmeyen ana harita karo indirmez (ana sayfa ilk açılışta ~40 uydu karosu / ~400 KB daha az); video kapakları görünüme yaklaşınca yüklenir; yayın kopyası esbuild ile küçültülür ve eski motorlar için ES2019'a indirilir (`araclar/kucult.js`; kaynaklar okunur kalır); `?? / ?.` yok, yalnız 3 küçük yama (globalThis, Array.flat, Object.fromEntries). Küme simgesi hesabı n² → n. Yeni yüklenen fotoğrafların ~360 px önizlemesi (`….t.jpg` → `….k.jpg`) listelerde kullanılır; eski fotoğraflar özgün dosyayla açılır.
- **Hafif mod:** eski Android, ≤2 GB bellek, ≤2 çekirdek, veri tasarrufu, Chrome < 80 ve Android tahta/TV'de kendiliğinden; haritada kareler gerçekten yavaşsa oturum için de açılır. Cam bulanıklığı, animasyonlar ve sınır çizgisi efektleri kapanır; Leaflet karo solması/işaretçi animasyonu kapalı. Ayarlar → Görünüm → Hafif mod (Otomatik / Açık / Kapalı) ya da adres `?hafif=1` / `?hafif=0`. Ayarlar'daki "Animasyonlar" kapatıldığında GSAP efektleri de artık durur (önceden durmuyordu).
- **Şifre yenileme:** e-postadaki bağlantı artık kendi sayfasına döner: `#/sifre-yenile` — "Yeni şifre" + "Yeni şifreyi tekrar yaz", güç göstergesi, doğrulama, bekleme/hata/başarı durumları; sayfa yenilense de form kaybolmaz (sekmeye özel işaret, jeton saklanmaz); süresi dolmuş/kullanılmış bağlantıda açıklama + aynı sayfadan yeni bağlantı isteme; başarılı değişiklikte diğer cihazlardaki oturumlar kapatılır. Dönüş adresi `…/?sifre=1` (Supabase izin listesinde `https://geogozcu.pages.dev/**` zaten kapsıyor).
- **Ana sayfa tanıtım videosu (37 sn):** yalnız sitenin gerçek kaydı (geniş harita → odak ve gözlem → Bildir akışı → haritada bağlam → kapanış kartı), tek parça Türkçe erkek anlatım (Ayarlar turundaki ses), görüntüye gömülü altyazı, çok hafif sentez fon (lisans gerektirmez), -16 LUFS. 720p (8,3 MB) + telefonda 480p (4,2 MB), 89 KB kapak; sayfada yazılı metni de var. Üretim: `node araclar/giris-video.js kayit | birlestir`. Eski 69 sn video Proje sayfasında duruyor (`media/tanitim.mp4`).
- **Denetim düzeltmeleri:** Ayarlar sayfası açılırken oluşan hata giderildi; açılışta alt bilginin görünüp kaybolmasından doğan düzen kayması (CLS 0,14 → 0,006) giderildi; şifre yenileme sayfasında "uygulamayı yükle" şeridi düğmeyi kapatmaz.
- **Testler (`araclar/test/`, yerel sunucu `node araclar/sunucu.js`):** `bildir.js` (dokunma/fare/klavye, 320–393 px ve masaüstü), `bildir-gonder.js` (uçtan uca gönderim, önizleme), `sifre-yenile.js` (süresi dolmuş, doğrudan açılış, geçerli bağlantı, F5, başarı, oturum süresi dolmuş), `hafif.js`, `denetim.js` (tüm sayfalar), `performans.js` (CPU 6× + Slow 4G emülasyonu). Hepsi sahte oturumla çalışır; veritabanına yazmaz.

## SÜRÜM 46 — güvenlik taraması bulguları (11 Ekim 2026)
Dış tarama (HostedScan: Nmap + OWASP ZAP pasif tarama) bulguları ve durumları:
- **ZAP 10055 · CSP zayıf (`unsafe-inline`, joker alan adı):** giderildi. `style-src 'self'` (satır içi stil yok — HTML'deki `style="…"` öznitelikleri `data-css="…"` oldu, splash.js bunları CSSOM ile uygular; enjekte edilen `style=` çalışmaz), `script-src 'self'`, `font-src 'self'`; `*.tile.opentopomap.org` yerine a/b/c açıkça yazıldı.
- **ZAP 90003 · Alt kaynak bütünlüğü (SRI) eksik:** giderildi. Google Fonts artık yerelden sunuluyor (`fonts/`, latin + latin-ext; SIL OFL). Sitede başka sunucudan yüklenen betik ya da stil kalmadı.
- **ZAP 10098 · Alanlar arası yanlış yapılandırma (`Access-Control-Allow-Origin: *`):** giderildi; Cloudflare'in eklediği başlık `_headers` ile kaldırıldı. Ek: `Cross-Origin-Resource-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`.
- **ZAP 10015 · Önbellek yönergeleri:** sayfa ve uygulama dosyaları `no-cache, no-store, must-revalidate`; yalnız değişmeyen kütüphane, simge ve yazı tipleri uzun süre (immutable) önbelleğe alınır. Çevrimdışı açılışı service worker sağlar.
- **ZAP 10031 · Kullanıcı denetimli HTML özniteliği:** yanlış pozitif. Site statik; sunucu isteğe göre HTML üretmez, adres parametresi sayfaya yansıtılmaz. Yine de CSP satır içi betik/stil çalıştırmaz.
- **Nmap · Açık TCP portları (80, 443, 2052–2096, 8080, 8443, 8880):** site Cloudflare'in paylaşımlı sunucularında çalışır; bu portlar Cloudflare'in standart HTTP/HTTPS vekil portlarıdır ve tüm Cloudflare sitelerinde açıktır. Arkasında bizim çalıştırdığımız bir servis yoktur; hepsi aynı statik siteye yönlenir. Proje tarafından kapatılamaz ve risk oluşturmaz (kabul edilen bulgu).

## SÜRÜM 45 — güvenlik sıkılaştırma (11 Ekim 2026)
- **N+1 sorgu:** gözlem gönderirken fotoğraflar artık sırayla değil aynı anda yüklenir; Excel/CSV içe aktarma satır satır değil 50'lik toplu ekleme yapar (hatalı partide yalnız o satırlar tek tek denenir). Diğer tüm listeler zaten tek sorgu (vote_counts, admin_observer_names, leaderboard RPC'leri; bildirimler + okundu bilgisi paralel).
- **Oturum jetonu:** “Beni hatırla” artık varsayılan KAPALI → jeton sessionStorage'da, tarayıcı kapanınca biter. Açıkken localStorage'da en çok 30 gün. Statik sitede httpOnly çerez kullanılamadığı için asıl koruma XSS'i engellemek: sıkı **Content-Security-Policy** (yalnız kendi betikleri; satır içi betik/olay yok — açılış betiği splash.js'e taşındı), `frame-ancestors 'none'`, `object-src 'none'`.
- **Yönetici denetimi sunucuda:** arayüzdeki `is_admin` yalnız menü göstermek için. Her yönetici işlemi veritabanında RLS kuralları + `is_admin()` ile, SECURITY DEFINER fonksiyonlarda içeride, edge function'larda (admin-user, resolve-maps) sunucuda doğrulanır. Kullanıcı kendi profilini yalnız `update_my_profile` ile değiştirebilir (is_admin alanına erişemez).
- **Giriş sınırı:** aynı tarayıcıda 5 hatalı denemeden sonra 30 sn kilit, her yeni hatada ikiye katlanır (en çok 15 dk). Sunucuda Supabase Auth IP başına istek sınırı uygular; oturumsuz çağrılabilen `ban_lookup` için IP başına 10 dk/10 sorgu sınırı (guncelleme15.sql, `rpc_throttle` tablosu).
- **Session replay / takip yok:** sitede analitik, reklam, oturum kaydı ya da takip çerezi yok; CSP bunu zorunlu kılar. Ek başlıklar: HSTS, X-Frame-Options DENY, COOP, Permissions-Policy (mikrofon, ödeme, FLoC/Topics kapalı). Gizlilik politikasına “Takip ve güvenlik” bölümü eklendi.

## SÜRÜM 44 — yeni tanıtım videosu (11 Ekim 2026)
- 69 sn, yalnız sitenin gerçek kaydı (yeni arayüz), açılış klibi yok. 10 sahne: ana sayfa → canlı gösterge → harita/kümeler → risk türleri + canlı mesafe ölçümü → gözlem ayrıntısı (puan, oylama) → liste filtreleri → giriş ekranı → liderlik → proje → kapanış.
- Anlatım: Ayarlar'daki turla aynı sakin erkek ses (araclar/video/ses2/); anlatımda ve altyazıda yer adı yok. -16 LUFS.
- Üretim: araclar/tanitim.js (kayit / birlestir).

## SÜRÜM 43 — harita kontrolleri sadeleşti (11 Ekim 2026)
- **Araç sütunu:** yalnız Ara, Konumum ve "Araçlar" (cetvel). Masaüstünde Araçlar'ın üstüne gelince sola doğru büyüyen hap açılır (Yakınımdakiler, Mesafe, Alan, Koordinat); fare çekilince küçülür; tıklama ve klavye odağıyla da açılır, Esc kapatır. Telefonda dokununca açıklamalı menü.
- **Sol üst:** yakınlaştırma (− +) ve ikonlu Gaziemir / İzmir aynı satırda iki hap.
- **Ölçek:** Leaflet'in beyaz yazı gölgesi kaldırıldı (açık yazıda "500 m / 2 km" çift görünüyordu); net cam etiket, genişlik yumuşak değişir.
- **Renk anahtarı:** "Ana risk başlığı" → "Risk türleri"; her ekranda kapalı başlar (masaüstünde 6 renk noktalı küçük hap), açılınca yukarı doğru büyür.
- type özniteliği olmayan metin kutuları da form stilinde (bakım modu mesajı koyu temada gri kalıyordu).
- Telefonda test edildi: misafir akışları (otomatik) + giriş yapmış hesapla Ayarlar → tur (11 adım), bildirim formu, yönetici paneli.

## SÜRÜM 42 — yeni tasarım dili tüm sitede, giriş animasyonu, harita düzeltmesi (11 Ekim 2026)
- **Tasarım token'ları:** gece siyahı #03080B, krem #EEF1EA, çam #122B2A, teal #88DECC; koyu temada daha derin zeminler. Birincil eylem açık temada gece siyahı, koyu temada krem hap.
- **Yazı:** Bricolage tamamen kalktı; başlıklar ince Poppins, metin Instrument Sans, küçük etiketler Instrument Sans büyük harf.
- **Üst çubuk her sayfada:** cam logo hapı, siyah menü hapı (etkin sayfanın altında kayan gösterge), krem "Riskli alan bildir" hapı; yapışkan, bulanık zemin.
- **Giriş / kayıt:** solda sinematik film + cam kartlar (emoji yerine çizgi ikon), sağda sabit form; motionsites "Sellix" dilinden giriş animasyonu (başlık satırları maskeden yükselir, açıklama bulanıklıktan netleşir, haplar oturur).
- **Giriş sonrası:** "Hoş geldin, @kullanıcı" perdesi (tıklayınca anında kalkar).
- **Sayfa geçişi:** üst bileşenler sırayla yükselir (harita yalnız solar); sayfa başlıkları satır satır açılır.
- **Tur:** ana sayfadaki "Turu izle" ve misafir daveti kaldırıldı; tur yalnız yeni hesaba ilk girişte sorulur ("Turu başlat / Şimdi değil"); Ayarlar → "Turu tekrar izle" doğrudan başlatır.
- **Hata:** "Sadece hâlâ açık olanlar" anahtarına basınca harita sayfası kayıyordu (gizli kutu etiket dışında konumlanıyordu) → düzeltildi; harita sayfasında belge kaydırması tamamen kapalı (overflow:clip). Hiç kapanmış kayıt yoksa bilgi mesajı çıkar.
- Açılış ekranı yeni dilde.

## SÜRÜM 41 — yeni hero, erkek anlatıcı, GitHub (11 Ekim 2026)
- **Ana sayfa hero yeniden:** tam ekran yeni alacakaranlık orman klibi (sol alt koyu, sağda kasaba ışıkları; `media/hero.*`), 3 katmanlı gölge, sol altta "geogözcü" künyesi + 3 satırlık ince başlık (Poppins 300) + 2 satır açıklama, krem "Haritayı aç" hapı, "Turu izle" bağlantısı, sağ altta "Kaydır". Ölçek 1280×960 referanslı `--u` birimiyle; telefon, kısa yatay ekran ve tablet kuralları ayrı.
- **Üst çubuk (ana sayfa):** cam logo hapı, siyah menü hapı, krem "Riskli alan bildir" hapı; hero geçilince buzlu cam.
- **Giriş animasyonu:** logo → menü → künye → başlık satırları maskeden yükselir → açıklama → düğmeler → "Kaydır"; bitince satır içi stil kalmaz. Az hareket tercihinde yok.
- **Canlı durum:** risk kadranı ve canlı sayılar hero'nun hemen altında ayrı bölümde.
- **Anlatıcı:** tur ve tanıtım videosu yeniden sakin erkek sesinde (tur doğal hızda ~1 dk). Medya dosyaları sürüm numarasıyla istenir (önbellekte eski ses kalmaz).
- Görüntü başlıkları Poppins 300.
- Kaynak kod GitHub deposunda (brkqxx/geogozcu, herkese açık).

## SÜRÜM 40 — harita sayfası, 1 dakikalık tur, yeni anlatıcı (11 Ekim 2026)
- **Harita (masaüstü):** sayfa artık kaymıyor; üst çubuk + harita/panel ekranı tam doldurur, alt bilgi gizli (panel kendi içinde kayar).
- **Harita kontrolleri:** yakınlaştırma, odak düğmeleri, araç çubuğu, katman seçici, açıklama kutusu, ölçek ve kaynak satırı her temada aynı koyu buzlu cam; "+ Bildir" tek satır.
- **Tur ~1 dk, 11 adım:** karşılama → harita → renklerin anlamı → küme → gözlem ayrıntısı → liste/filtreler → risk bildir → liderlik → proje → profil (giriş yapmışsa) → kapanış. Ayarlar → "Turu tekrar izle" ve yeni hesabın ilk girişi artık bu sinematik turu açar; bitince ilk görevler başlar (eski karşılama akışı yalnız yedek).
- **Anlatıcı:** kullanıcının seçtiği sıcak kadın sesi (tur ve tanıtım videosu). Tur kayıtları %10 hızlı (perde korunur), video doğal hızda. Tanıtım videosu 63 sn.
- Ses ses-ornekleri/ klasöründe karşılaştırma örnekleri var (sitede yayınlanmaz).

## SÜRÜM 39 — sesli tanıtım turu (11 Ekim 2026)
- Ana sayfada **Turu izle** (ve ilk ziyarette küçük davet kartı): kendi imleciyle gerçek arayüzü gezer — hero → harita → Gaziemir odağı/küme → gözlem ayrıntısı (puan + oylama) → liderlik tablosu → "Riskli alan bildir".
- Her adım stüdyo kalitesinde Türkçe ses kaydıyla (media/tur/*.mp3, -16 LUFS) eşzamanlı; altyazı sesle birlikte değişir. Tıklama/kaydırma/tuş turu keser. Tarayıcı konuşma sentezi kullanılmaz.
- Orman görüntüsü "Temsilî görüntü" olarak etiketli.
- Sınıf adları gtour-* (uygulamanın kendi ilk kullanım turu .tour ile çakışmasın diye).

## SÜRÜM 37 — sinematik ana sayfa (11 Ekim 2026)
- ui-ux-pro-max tasarım sistemi (kaydırmayla anlatı, doğa/bilim stili, köz turuncusu vurgu) + motionsites.ai "Nature Portfolio" şablonundan uyarlanan hareket dili.
- Ana sayfa hero: tam ekran, döngüde oynayan sessiz orman filmi (`media/hero.webm/mp4`; "temsilî görüntü" notu), kenar karartma, paralaks.
- Başlıklar Instrument Serif (hero: kelime kelime bulanıktan netleşir; "yangın gözcüsü" italik/köz rengi). Arayüz metinleri sans kalır.
- Ana sayfada üst çubuk film üstünde saydam, hero geçilince buzlu cam; "Kaydır" işareti; masaüstünde küçük fark-karışımlı imleç.
- Film; az hareket, veri tasarrufu, gizli sekme ya da başka sayfada oynamaz.
- **Rehber oynatıcısı kaldırıldı** (kullanıcı isteği): ana sayfada yerine 49 sn'lik tanıtım videosu var; Proje sayfasındaki Rehber bölümü de kaldırıldı (tanıtım videosu orada kalıyor). Sayfa değişince tanıtım videosu durur.

## SÜRÜM 34–36 — sesli tanıtım videosu yayında (10 Ekim 2026)
- **Proje → Tanıtım videosu** (`media/tanitim.mp4`, 49 sn, 1920×1080, 30 fps, H.264 + AAC, altyazı gömülü; ayrıca `media/altyazi.srt`).
  - Açılış (ilk ~7 sn): **temsilî** orman/yerleşim sahnesi; videoda "Temsilî görüntü" yazar.
  - Geri kalan her şey: canlı sitenin gerçek tarayıcı kaydı (Playwright): ana sayfa → harita/kümeler → gözlem ayrıntısı (puan + "düzeldi mi?" oyu) → Proje grafikleri → liderlik tablosu → kapanış kartı.
  - Anlatım: Türkçe anlatıcı kaydı, −16 LUFS.
  - Üretim hattı: `node araclar/tanitim.js kayit` (kayıt betiği) → playwright-cli ile kayıt → `node araclar/tanitim.js birlestir` (FFmpeg). Ayrıntı: `araclar/video/anlatim.md`.
- **iPhone için video akışı:** Cloudflare Pages statik dosyada Range isteğini desteklemiyor → `functions/media/[[path]].js` 206 parça yanıtı verir
  (boyutlar yayında `araclar/medya-boyut.js` ile üretilir). Service worker `media/` ve Range isteklerine karışmaz.
- **Arayüz denetimi (Vercel web arayüz yönergeleri):** koyu temada `color-scheme`, harita arama kutusuna görünür odak, tam ekran/sunum katmanlarında
  `overscroll-behavior: contain` ve çentik payı.

## SÜRÜM 33 — rehber cilası, sunum modu, dokunmatik iyileştirmeler (10 Ekim 2026)
- **Rehber sesli anlatımı:** okunacak metin altyazıdan ayrı ve okunuşa göre yazıldı ("sıfırdan yüze", "yüz on iki").
  Anlatım bitmeden bölüm sonuna gelinirse görüntü son karede bekler, ses bitince devam eder (ses–görüntü hep aynı bölümde).
  En doğal Türkçe ses kendiliğinden seçilir (Edge "Natural" sesleri öncelikli). Bölüm sonlarına okuma payı eklendi (~39 sn).
- **Oynatıcı:** klavye kısayolları (boşluk/K oynat, ←/→ 3 sn, M ses, F tam ekran, 1-6 bölüm); sekme gizlenince durur;
  tam ekranı desteklemeyen tarayıcılarda (iPhone Safari) sayfayı kaplayan yedek görünüm; harita nabız halkaları
  yalnız oynarken çalışır (pil/akıcılık); kayan şerit ekran dışındayken durur.
- **Sunum modu:** `https://geogozcu.pages.dev/?sunum` → rehber tüm ekranı kaplar, sesli anlatım açık, kontroller fare
  durunca gizlenir, Esc siteye döner. `?sunum=sessiz` anlatımsız.
- **Video kaydı:** `araclar\rehber-video.ps1` rehberi 1920×1080 WebM olarak kaydeder (`araclar\video\`).
- **Telefon:** harita odak düğmeleri, Proje menüsü, rehber düğmeleri ve bölüm düğmeleri parmakla rahat basılacak boyda (≥38–44 px).

## SÜRÜM 32 — sinematik arayüz, rehber, kaynak kod, saha verisi (10 Ekim 2026)
- **GSAP 3.13** (vendor/gsap.min.js, ScrollTrigger, SplitText) ve yeni `sinema.js`:
  ana sayfa başlığı satır satır açılır, imleci izleyen ışık + film greni, kayan risk şeridi, kaydırınca beliren bölümler.
- **Rehber** (ana sayfa `#rehber` ve Proje → Rehber): video gibi oynayan 45 sn'lik, 6 bölümlü tanıtım
  (sorun → gözlem → puan → harita → takip → sen). Oynat/duraklat, sürüklenebilir ilerleme çubuğu, bölüm atlama,
  tam ekran, isteğe bağlı Türkçe sesli anlatım (tarayıcının konuşma sentezi). Harita sahnesi gerçek Gaziemir
  sınırını ve canlı bildirim noktalarını kullanır. "Az hareket" seçeneğinde kendiliğinden oynamaz.
- **Proje sayfası:** bölüm menüsü bilgisayarda artık en üste yapışıyor (kayma / üst üste binme düzeldi);
  en alta "Kaynak kod ve amacımız" bölümü: hedefler + `geogozcu-kaynak.zip` indirme (deploy sırasında
  `araclar/kaynak.js` üretir; config.js boş şablon, kötü söz listesi çıkarılmış).
- **Saha verisi:** Google Forms Excel'indeki 20 gözlem (satır 2-22, konumsuz satır 6 hariç) haritaya eklendi
  (`source='import'`, gözlemci adları maskeli, puan tablosuna sayılmaz). Satır 6'nın konumu yok; yönetici
  panelindeki "Veri içe aktar" ile aynı dosya yüklenip "Haritada seç" ile eklenebilir (diğer satırlar "zaten ekli" görünür).
- Yerel deneme: `node araclar/testlive.js` → http://localhost:8000/test-live.html (gerçek veritabanı, önbellek kapalı).

## SÜRÜM 11-13 — beta testi hazırlığı (5 Ekim 2026)

- **Mailsiz kayıt:** hesap `signup` sunucu fonksiyonuyla anında onaylı açılır (IP başına saatte 10 kayıt). Google düğmesi yalnızca Supabase'de Google girişi açıksa görünür.
- **"Sorun çözüldü mü?" oylaması:** her bildirimde 👍/👎 ve eklenme tarihi. En az 3 oy ve %60+ "düzelmiş" → yöneticilere haber, "🔧 Düzelmiş olabilir" sekmesi; çözülen bildirim 2 gün sonra haritadan kalkar (`guncelleme11.sql`).
- **Yeni tanıtım:** 8 animasyonlu ekran (risk puanı ve oy demoları), 8 adımlı tur, "🎯 İlk görevlerin" kartı.
- **Yönetici:** telefonda 🛡️ düğmesi; hesap silme (fotoğraflarıyla birlikte, `admin-user` fonksiyonu); **tüm yöneticiler eşit yetkili**, "Kurucu" yalnızca görünen bir rozet; Ayarlar → "Rozetlerimi düzenle".
- **Hatalar:** bildirim kutusunun ekranı kaplaması (sınıf adı çakışması), telefonda Ayarlar kartının taşması, süresi dolmuş sıfırlama bağlantısında boş ekran.
- **Sürüm 14:** karşılama sayfası (`#/ana`; giriş yapmamış ziyaretçi ilk bunu görür), sade bildirim seçimi (Yangın / Acil / Başka bir risk → alt başlıklar; seçimden sonra tek satırlık özet), yönetici yöneticiyi silemez, hesap silme tek tık.
- **Sürüm 15 — harita:** uydu Esri World Imagery'de kaldı (Gaziemir: 20 Ocak 2026 çekimi, 34 cm; Esri yeniledikçe kendiliğinden güncellenir) ve haritada görüntü tarihi etiketi gösteriliyor. Sokak ve sade harita, güncellenmeyen Esri katmanlarından OpenStreetMap verili CARTO Voyager / Positron'a geçti.
- **Sürüm 16 — kurumsal seviye harita:**
  - `harita-araclari.js` (ayrı modül, JSDoc tipleri + `// @ts-check`): global `GG` deposu (`GG.flyTo`, `GG.get().map`, `GG.subscribe`), 5 altlıklı katman seçici (uydu, sokak, topoğrafik, gece, sade; yumuşak geçiş), araç çubuğu (yer arama/otomatik tamamlama, yakınımdakiler, konumum, mesafe ölçme, alan hesaplama, koordinat alma + "bu noktayı bildir").
  - Performans: kümeleme toplu ekleme + `chunkedLoading`, tembel balon içeriği, 800+ noktada canvas çizim, listede sayfalama, 1500+ bildirimde yalnızca ekrandaki alanı yükleme (400 ms debounce).
  - Filtreler: eklenme zamanı, sadece açık olanlar, sadece haritada görünen alan, aktif filtre sayısı ve "Sıfırla".
  - Cam efektli bildirim balonu ve üzerine gelince bilgi; kümeler en yüksek riske göre renkli.
  - Yönetici fotoğraf düzenleme (kapak yap, döndür, sil, ekle) — `guncelleme13.sql`.
  - Bildirimlerim sayfası kompakt satırlar + sekmeli yapı; "Proje" sayfası (#/proje): problem, yöntem, risk puanı tablosu, canlı grafikler, açık veri (CSV/GeoJSON).
  - Ana sayfa: yangın tehlike göstergesi kadranı + topoğrafik arka plan.
  - Açılış sağlamlığı: kütüphaneler `vendor/` klasöründen (sabit sürüm), service worker'da 4 sn ağ zaman aşımı, 12 sn'de açılmazsa "Yeniden dene".
  - Okul, ekip ve danışman bilgisi `config.js`'de (`SCHOOL`, `TEAM`, `ADVISOR`, `PROJECT_TITLE`) — proje sayfasında görünür.
- **Sürüm 17 — hata düzeltmeleri:** CARTO karoları API anahtarı istemeye başladığı için sokak haritası OpenStreetMap'e, gece ve sade harita Esri gri tuvallerine geçti (önizlemelerde "API KEY REQUIRED" görünüyordu). Telefonda dokununca takılı kalan "üzerine gelme" kaydırmaları kapatıldı; arka plan yenilemesinde liste ve pinler artık yeniden kayarak/düşerek girmiyor; uygulamanın kendi yakınlaştırmaları alt paneli kapatmıyor; katman geçişi yarım kalırsa eski katman temizleniyor; uzun bildirim balonu harita yüksekliğini aşmıyor.
- **Sürüm 18 — telefonda tam ekran harita:** bildirim listesi artık haritanın altında sürekli durmuyor; alttaki "Liste · N bildirim" düğmesiyle açılıyor (acil durum varsa kırmızı nokta), "✕", aşağı sürükleme ya da haritaya dokunma ile kapanıyor. Panel üst/alt kenara sabitlendi. Asıl hata: `.view`'deki `will-change: transform` (ve geçiş animasyonu) paneli ekrana değil sayfaya göre konumlandırıyordu; iPhone'da altta boşluk, üstte kesilme yapıyordu. Leaflet kaynak yazısı telefonda tek satır (dokununca tamamı).
- **Sürüm 19-20 — veri içe aktarma ve telefonda sade araçlar:**
  - Yönetici paneli → **Veri içe aktar**: Excel / CSV / GeoJSON. Sütunlar otomatik eşlenir (değiştirilebilir). Konum dosyadaki koordinattan (ondalık ya da 38°18'33.5"N) veya Google / Apple Haritalar bağlantısının işaret ettiği **kesin** noktadan alınır (`resolve-maps` sunucu fonksiyonu; Google'da `!3d…!4d…` yer işareti, Apple'da `coordinate=`). İlçe ve mahalle, bildirim formuyla aynı kuralla o noktadan bulunur. Önizleme haritası + tabloda koordinat düzeltme / "Haritada seç". Aynı satır iki kez eklenmez. Gözlemci adı maskeli, "@kullanıcı" yerine "Yönetici tarafından eklendi"; puana sayılmaz (`guncelleme14.sql`). Drive fotoğrafları giriş istediği için aktarılamaz; bağlantı yönetici notunda, "Fotoğrafları düzenle" ile eklenir.
  - Telefonda harita: sağ altta Ara / Konumum / Araçlar (açıklamalı menü: Yakınımdakiler, Mesafe, Alan, Koordinat), liste düğmesi sağ altta, uydu tarihi kısa ve sol altta, renk göstergesi sol üstte. Proje sayfasındaki bölüm menüsünün kaydırma çubuğu gizlendi.
  - Yardımcı betikler `araclar\` klasöründe: `deploy.ps1` (yayın), `harness.js` (yerel test sayfası), `sweep.js` (tüm sayfaları tarayan kontrol), `verify.ps1` (canlı kontrol).
- **Barındırma Netlify'dan Cloudflare Pages'e taşındı** (Netlify ücretsiz kredisi bitmişti).

---
Kullanıcılar kayıt olur, e-postasına gelen kodla hesabını doğrular, riskli alanın fotoğraflarını ve anket cevaplarını gönderir. Bildirim **anında haritada yayına girer**; sadece uygunsuz dil veya anlamsız içerik taşıyan kayıtlar incelemeye düşer.

Dosyalar: `index.html`, `style.css`, `app.js`, `config.js`, `supabase.sql` (ilk kurulum), `guncelleme.sql`, `guncelleme2.sql`, `guncelleme3.sql`, `MAIL-KODU.md`.

---

## SÜRÜM 10 — bakım modu, yeni ban sistemi, şifre sıfırlama, telefonda tam ekran bildirim

Veritabanı (`guncelleme11.sql`) ve `admin-user` sunucu fonksiyonu doğrudan Supabase'e uygulandı.

- **Bakım modu:** Yönetici paneli → Genel bakış → “🛠️ Bakım modunu aç”. Açıkken yöneticiler dışında herkes “Site güncelleniyor” ekranını görür (en geç 30 sn içinde), bitince kendiliğinden açılır. Yöneticiler bakım ekranındaki “Yönetici girişi” ile girebilir. Güncelleme yüklemeden önce aç, bitince kapat.
- **Ban:** Banlanan kişinin oturumu artık kapanmaz. “Tamam”a basınca sadece haritayı görür; bildirim, oy, profil, ayarlar, lider tablosu kilitli. Üstte “Hesabın kısıtlı” şeridi durur. Ban açıkken atılırsa / kaldırılırsa 30 sn içinde sayfa yenilemeden uygulanır. Cihaz ve IP arka planda yine kaydedilir ve uygulanır.
- **Ban geçmişi sade:** Bir ban = tek satır (kullanıcı, sebep, süre, durum, “🔓 Kaldır”). Kaldır, o banın hesap + cihaz + IP kısıtlamalarını birlikte kaldırır.
- **Yönetici şifre sıfırlama:** Kullanıcı → Yönet ⋯ → 🔑 Şifre sıfırla: sıfırlama maili gönder ya da doğrudan yeni şifre belirle (başka yöneticinin şifresi değiştirilemez, işlem günlüğe yazılır).
- **Şifre sıfırlama düzeldi:** Bağlantı artık doğrudan “Yeni şifre belirle” formunu açar; hata mesajları Türkçe. Mailin Türkçe olması için `SIFRE-MAILI.md`'yi uygula (Supabase panelinden).
- **Telefonda bildirim ayrıntısı:** Listeden, pinden veya acil kartından dokununca tam ekran açılır; büyük fotoğraf (birden çoksa kaydırılır), risk çubuğu, ✕ kapat, “Haritada göster”. Harita kendiliğinden yakınlaşmaz.
- **Oylama düzeldi:** Haritadaki balonda “Sorun çözüldü mü?” düğmeleri çalışmıyordu (Leaflet tıklamayı yutuyordu).
- **Harita:** Gaziemir/İzmir düğmeleri koyu cam tasarım, İzmir sınırı camgöbeği neon çizgi, uzaktan bakınca “GAZİEMİR” etiketi; telefonda “Gaziemir” düğmesi alanın tamamını liste panelinin üstünde gösterir.
- **Giriş:** Boş alan kontrolü; ağ hatası / çok deneme artık “şifre hatalı” diye gösterilmiyor.

## SÜRÜM 9 — gizlilik, sade yönetici paneli, kayıt doğrulama

- **Gözlemci adı gizli:** Haritada ve her yerde “B---r U---l” görünür. Gerçek ad veritabanından herkese **hiç gönderilmez** (sütun yetkisi); sadece yöneticiler `admin_observer_names` ile görür.
- **Kayıt doğrulama ekranı:** Kod beklemek yerine “Mail kutunu aç → bağlantıya tıkla → geri dön” adımları, e-posta sağlayıcısına göre “Mail kutumu aç” düğmesi, sekmeye dönünce anında kontrol, “Tıkladım, kontrol et”, 60 sn beklemeli “Maili tekrar gönder”. Kod kutusu isteğe bağlı olarak altta.
- **Rozetler:** Yönetici katalogdakilerin yanında istediği adla özel rozet verebilir (uygunsuz adlar engellenir), kendi rozetlerini — “Yönetici” dahil — kaldırabilir.
- **Banlama:** “Banlama” sekmesinin başında kullanıcı seçip banlama kutusu; altında ban geçmişi.
- **Sade yönetici paneli:** Solda gruplu menü (telefonda kaydırılabilir), kullanıcılar tablo yerine sade satırlar, her kullanıcı için tek “Yönet ⋯” penceresi. İstatistikler “Genel bakış”ta.
- **Gizlilik Politikası, “Verilerini nasıl kullanıyoruz?”, Kullanım koşulları:** Sayfa altında, kayıt ve giriş formunda, Ayarlar → Yardım'da küçük bağlantılar; tıklayınca açılır. İletişim adresi `config.js` → `CONTACT_EMAIL`.
- Harita göstergesi bildirim balonunu kapatmıyor; yazıların yanlışlıkla seçilmesi engellendi.

## SÜRÜM 8 — profesyonel kullanıcı sistemi

- **Kullanıcı adı:** 72 saatte bir değiştirilebilir (geri sayım), son değişiklik tarihi görünür, büyük/küçük harf duyarsız benzersiz, yazarken canlı uygunluk kontrolü. Tüm eski adlar saklanır; profilde “Geçmiş kullanıcı adları”, lider tablosunda “↺ eski:” olarak görünür. Eski adla aranan profil yeni ada yönlendirir.
- **Küfür filtresi (sunucuda):** Yönetici panelinden düzenlenen kara liste. Büyük/küçük harf, Türkçe karakter, sayı/sembol gizlemesi (S1KT1R, 0r0spu, $iktir, Y4RR4K) ve harf tekrarı (siiiktir) yakalanır; “ışık”, “sarnıç”, “yaramaz” gibi masum kelimeler yakalanmaz. Kullanıcı adı, kayıt, bildirim notları ve adreslerde çalışır.
- **Hesap askıya alma:** Süresiz veya geçici (1/3/7/30 gün), sebep, ban geçmişi (kaldırılanlar silinmez), kaldırma. Askıya alınan kişi **giriş yapamaz** (Supabase Auth seviyesinde, `admin-user` Edge Function ile); denediğinde sebebi ve geri sayımı görür.
- **Rozetler:** Kurucu, Yönetici, Moderatör, Doğrulanmış Kullanıcı (mavi tik), VIP, Destekçi, İçerik Üreticisi, Erken Katılan, Beta Kullanıcısı ve proje rozetleri. Birden fazla rozet; animasyonlu (parlama, ışıltı). Profilde ve lider tablosunda görünür.
- **Karşılama turu:** Yeni kullanıcıya 4 karşılama ekranı (kaydırılabilir, ilerleme çubuğu, Geç) ve ardından ekrandaki öğeleri tek tek vurgulayan 6 adımlı tur. Ayarlar → Yardım merkezi'nden tekrar izlenebilir.
- **Ayarlar:** Telefonda uygulama gibi iç içe menü, bilgisayarda iki sütun. Hesap ayarları (profil, kullanıcı adı, hesap bilgileri, güvenlik), Bildirimler (anlık/push, e-posta, sistem duyuruları), Görünüm, Bu cihaz, Yardım merkezi (tanıtım turu, kullanım rehberi, SSS).
- **Herkese açık profil:** `#/profil/kullanıcıadı` — avatar, rozetler, puan, sıra, eski adlar, son bildirimler, “Şikâyet et”.
- **Yönetici paneli:** Genel bakış (toplam kullanıcı, günlük/haftalık aktif, yeni kayıtlar, askıdaki hesaplar, açık şikâyetler, 14 günlük kayıt grafiği, en aktif kullanıcılar), kullanıcı arama/filtre/düzenleme (ad düzeltme), rozet verme/kaldırma, yasaklı kelimeler, şikâyet edilen kullanıcılar.
- **Arayüz:** Cam efekti (glassmorphism), sayfa geçişleri, açık/koyu tema; yalnızca transform/opacity animasyonları (akıcı 60 FPS hedefi).
- Dosyalar: `guncelleme8.sql`, `supabase-functions/admin-user/index.ts`.

## SÜRÜM 6 — neler eklendi

- **Hata düzeltmeleri:** iPhone'da kendiliğinden uzaklaşma (sayfa taşması) giderildi; telefonda harita sayfası kaymıyor, liste paneli parmakla sürüklenir, haritaya dokununca iner. Netlify rozeti telefonda butonların üstünden alındı (Ayarlar'dan bu cihazda gizlenebilir). Kayıtlı e-postayla tekrar “Kayıt ol” denenince artık sonsuza dek kod beklemiyor, girişe yönlendiriyor.
- **Lider tablosu:** Podyum, sıralama, dönem (tüm zamanlar/30 gün/7 gün) ve kategori filtresi. Puan: yayındaki bildirim 10, yüksek risk +5, orman yangını +3, acil +3, çözüldü +5.
- **Avatar ve rozet (nametag):** Fotoğraf yükleme veya emoji + renk; kazanılan rozetlerden biri takılır. Yeni rozet kazanınca bildirim gelir. Yönetici özel rozet verebilir (Proje Ekibi, Saha Ekibi…).
- **Hesap kısıtlama (yasaklama):** Yönetici bir kullanıcıyı 1/7/30 gün veya süresiz kısıtlar; isteğe bağlı cihazları ve IP adresleri de kısıtlanır. Kısıtlı kişi haritayı görür ama bildirim gönderemez ve fotoğraf yükleyemez (sunucuda engellenir). “Yasaklar” sekmesi, kullanıcı başına “Cihazlar” penceresi (cihaz adı, IP, ilk/son görülme).
- **Cihaz kaydı:** Her giriş cihaz ve IP ile kaydedilir; kullanıcı Ayarlar'da kendi cihazlarını görür.

## SÜRÜM 5 — neler eklendi

- **Bildirim gönderilememe sorunu:** İlçe seçimi kaldırıldı; ilçe ve mahalle işaretlenen noktadan otomatik bulunur. Eksik alan olursa sayfa o alana kayar, kart kırmızı çerçeveyle sallanır ve uyarı çıkar.
- **Adım adım form:** Önce “Ne gördün?”, ardından alt başlık; seçince formun geri kalanı animasyonla açılır. Üstte 4 adımlı ilerleme çubuğu (Başlık · Konum · Foto · Detay).
- **Yol ve acil durumda itfaiye sorusu yok.** Yapı sayısı da sorulmuyor.
- **Öğretmen önerisi:** Orman yangını “Ana odak · küresel sorun, yerel çözüm” olarak öne çıkarıldı. Yeni **Acil altyapı arızası** kategorisi: patlak su borusu, taşan kanalizasyon, kopmuş kablo, gaz kokusu. Formda tek dokunuşla arama düğmeleri (185 İZSU, 187, 186, 112). Haritada kırmızı-mavi yanıp sönen pin ve panelin üstünde “Acil durumlar” şeridi. Yönetici “✅ Çözüldü” diyebilir; bildiren kişiye otomatik teşekkür mesajı gider.
- **Telefon arayüzü:** Cihaz (iPhone/Android/PC) ve tarayıcı (Safari/Chrome/Samsung/Brave…) algılanır. Telefonda alt sekme çubuğu, ortada “+” bildir düğmesi, tam ekran harita ve alttan kaydırılan liste paneli.
- **Uygulama gibi kurulum (PWA):** Android'de “Yükle” düğmesi, iPhone Safari'de “Paylaş → Ana Ekrana Ekle” tarifi. İkon, tam ekran açılış, çevrimdışı açılış.
- **Beni hatırla:** Kapalıysa tarayıcı kapanınca oturum biter. Giriş kayıtlarına cihaz bilgisi yazılır.
- Fotoğrafı sürükle-bırak, iğneyi sürükleyerek konum düzeltme, son girilen gözlemci adı hatırlanır, titreşimli geri bildirim.

## SÜRÜM 4 — neler eklendi

Veritabanı (`guncelleme4.sql`) ve yayın doğrudan Supabase ve Netlify'a uygulandı.

- **Bağlantıyla giriş düzeldi.** Maildeki bağlantıya başka sekmede tıklayınca, kod ekranında bekleyen sekme kendiliğinden içeri girer. Süresi dolmuş bağlantı anlaşılır bir mesaj gösterir.
- **Yükleme ekranı** ve sayfa üstünde ince yükleme çubuğu; listelerde iskelet yükleyici.
- **Yazı efektleri:** başlıklar kelime kelime, paragraflar kaydırdıkça yavaşça açılır.
- **Giriş ekranında Hakkımızda:** Neyi amaçlıyoruz, nasıl çalışır, biz kimiz, canlı istatistikler, 112 uyarısı.
- **Gerçek sınırlar:** İzmir ili ve Gaziemir ilçesinin gerçek sınırları (`sinirlar.js`). İzmir dışı koyulaşır, Gaziemir parlayan kesikli çizgiyle gösterilir. “Gaziemir / İzmir” odak düğmeleri.
- **Kategoriler “risk taşıyan alan” diliyle:** Harita aktif yangın göstermez; formda 112 uyarısı var.
- **Bildirim zili:** Yöneticinin gönderdiği duyurular ve “bildirimin yayına alındı/kaldırıldı” mesajları anında gelir, isteğe bağlı sesli.
- **Etkinlik günlüğü (log):** Kayıt, giriş, çıkış, bildirim gönderme/silme, durum değişikliği, yetki değişikliği, şifre değişikliği. Kullanıcı kendi geçmişini “Bildirimlerim → Etkinlik geçmişi”nde, yönetici herkesinkini “Yönetici paneli → Kayıtlar”da görür (CSV indirilebilir).
- **Yönetici → Bildirim gönder:** Herkese veya tek kullanıcıya; tür, başlık, mesaj, bağlantı; canlı önizleme; geri çekme.
- **Ayarlar sayfası:** Kullanıcı adı değiştirme, şifre değiştirme (güç göstergesi), tüm cihazlardan çıkış, tema, varsayılan harita, animasyon ve ses aç/kapa, hesabı silme.
- **Giriş ekranı:** Şifre göster/gizle, şifre gücü, Caps Lock uyarısı, son kullanılan e-posta hatırlanır.

---

## 0. SÜRÜM 3

1. **SQL Editor → New query → `guncelleme3.sql`'in tamamını yapıştır → Run.** Yeni “Yol çukuru ve yol hasarı” kategorisinin sütunlarını ekler. Bunu çalıştırmadan çukur bildirimi gönderilemez.
2. **Doğrulama maili sorunu** için `MAIL-KODU.md`'yi takip et: Google ile giriş + kendi Gmail'inle mail gönderme (ikisi de ücretsiz).
3. Siteyi yeniden yayınla (bkz. bölüm 2), tarayıcıda **Ctrl+F5**.

**Bu sürümde neler var**

- **Yol çukuru bildirimi.** 5. ana başlık: yol çukuru, açık/kırık rögar kapağı, asfalt çökmesi, kaldırım hasarı. Sorular: boyut, derinlik, yolun neresinde olduğu, trafik yoğunluğu. Risk puanı bunlara göre hesaplanır (ör. araç şeridinde, büyük ve derin bir çukur yoğun trafikte = 80, yüksek risk).
- **Google ile giriş.** Supabase'de Google sağlayıcısı açılınca giriş ekranında kendiliğinden görünür; kapalıyken gizlidir.
- **Anlaşılır mail hataları.** E-posta sınırına takılınca kullanıcıya ne yapacağı söylenir.
- **Efektler.** Pinler haritaya yukarıdan düşer, yüksek riskli pinler nabız gibi atar, yakın pinler sayılı kümelere toplanır, listede kartlar sırayla belirir, özet sayaçları sayarak artar, butonlarda dokunma dalgası, risk puanı kartı seviyeye göre renklenir, giriş ekranında hareketli renk lekeleri, başarılı gönderimde konfeti. Cihazda “hareketi azalt” açıksa tüm animasyonlar kapanır.
- Harita panelinde **özet şeridi**: toplam / yüksek riskli / son 7 gün.

---

## 1. Supabase adımları (sırayla)

**Adım 1 — SQL.** SQL Editor > New query > `guncelleme2.sql` dosyasının tamamını yapıştır > **Run**. (Daha önce `guncelleme.sql`'i çalıştırmadıysan önce onu çalıştır.)

Bu dosya şunları yapar: ilçe sütununu ekler, bildirimlerin varsayılan durumunu "yayında" yapar, işaretlenme sebebi sütununu ekler, kullanıcının kendi bildirimini silmesine izin verir.

**Adım 2 — Doğrulama kodu e-postası.** Authentication > Emails. İki şablonu düzenle:

*Confirm signup* (kayıt doğrulama):
```html
<h2>İzmir Risk Haritası</h2>
<p>Hesabını doğrulamak için kodun:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
```

*Magic Link* (şifresiz giriş):
```html
<h2>İzmir Risk Haritası</h2>
<p>Giriş kodun:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
```

*Reset Password* şablonunu olduğu gibi bırak; o bağlantıyla çalışır.

**Adım 3 — Adresler.** Authentication > **URL Configuration**:
- **Site URL**: sitenin yayın adresi (aşağıdaki adımda alacaksın).
- **Redirect URLs**: aynı adresi buraya da ekle. Şifre sıfırlama bağlantısı bu listede olmayan bir adrese dönemez. Yerelde de deneyeceksen `http://localhost:8000` satırını da ekle.

**Adım 4 — Giriş ayarı.** Authentication > Sign In / Providers > Email: **Confirm email** açık olsun.

> Ücretsiz planda saatlik e-posta sınırı vardır. Çok sayıda deneme hesabı açacaksan Confirm email'i geçici kapatabilirsin.

---

## 2. Siteyi yayınlama (Cloudflare Pages)

Site **https://geogozcu.pages.dev** adresinde, Cloudflare Pages'te (ücretsiz, trafik sınırı yok, DDoS koruması otomatik). Cloudflare projesinin adı: `geogozcu`.

1. Yayınlanacak dosyaları bir klasöre koy: `index.html`, `style.css`, `app.js`, `config.js`, `sinirlar.js`, `sw.js`, `manifest.webmanifest`, `site-tek-dosya.html`, `icons/` ve `_headers`.
2. Her sürümde `index.html` içindeki `?v=` numaralarını ve `sw.js` içindeki `CACHE` adını bir artır (telefonlar eski sürümde takılmasın).
3. Terminalde: `npx wrangler pages deploy <klasör> --project-name geogozcu --branch main --commit-dirty=true` (ilk seferde tarayıcıda Cloudflare girişi ister).
4. Supabase > Authentication > URL Configuration: **Site URL** `https://geogozcu.pages.dev`, **Redirect URLs** `https://geogozcu.pages.dev/**`.

`_headers` dosyası sayfa, kod ve `sw.js` için "no-cache" kuralını koyar; böylece güncelleme anında herkese gelir. (`netlify.toml` artık kullanılmıyor.)
---

## 3. Bu sürümde ne değişti

**Harita.** Sokak haritası artık CARTO altlığı kullanıyor; eski OpenStreetMap sunucuları dosyadan açılan sayfaları engellediği için "Access blocked" karoları çıkıyordu. Üç altlık var: uydu görüntüsü, sokak haritası, sade harita. Sağ üstteki katman düğmesinden değiştirilir. Ölçek çubuğu eklendi.

**Bölge.** Artık tüm İzmir. 30 ilçe listeden seçilir, mahalle isteğe bağlı metin alanıdır. Harita İzmir dışına kaydırılamaz; İzmir dışında bir nokta işaretlenirse "şu an desteklenmiyor" uyarısı çıkar.

**Yönetici onayı kaldırıldı.** Bildirim gönderilir gönderilmez yayında. Yerine otomatik denetim var:
- Küfür ve hakaret listesi (harf yerine rakam yazma gibi oyunları da yakalar)
- Anlamsız metin tespiti (aynı harfin tekrarı, sesli harfsiz uzun diziler, "asdasd", "deneme" gibi kalıplar)
- Ad soyadın birlikte yazılmamış olması
- Bir yıldan eski gözlem tarihi
- Hiçbir unsur işaretlenmemiş ve not da yazılmamış olması

Bunlardan birine takılan bildirim yayına girmez, yönetici panelindeki **İncelenecek** sekmesine düşer ve sebebi kartta yazar. Yönetici yayına alabilir veya kaldırabilir.

**Kullanıcı kendi bildirimini silebilir.** Bildirimlerim sayfasındaki Sil butonu fotoğrafları da temizler.

**Giriş seçenekleri.** Şifremi unuttum (e-postaya sıfırlama bağlantısı, sonra yeni şifre ekranı) ve şifresiz e-posta kodu ile giriş eklendi.

**Özel tema rengi.** Beş hazır rengin yanında artı işaretli renk seçici var; istediğin rengi seçersin, site koyu/açık yazı rengini otomatik ayarlar.

**Yönetici paneli.** En çok bildirim gelen ilçeler şeridi eklendi, sekme adları yeni akışa göre düzeltildi, CSV'ye ilçe ve işaretlenme sebebi sütunları eklendi.

---

## 4. Bilinen sınırlar

- **Uydu görüntüsünün tarihi.** Esri World Imagery kullanıyoruz; görüntü tarihi bölgeye göre değişir ve biz seçemeyiz. Kent merkezlerinde genelde 1-3 yıllıktır. Daha güncel görüntü ücretli servis gerektirir.
- **Küfür filtresi tarayıcıda çalışır.** Teknik bilgisi olan biri filtreyi atlatabilir. Gerçek koruma yönetici panelidir; bildirimleri düzenli kontrol et. Daha sağlam çözüm Supabase Edge Function ile sunucu tarafında denetimdir, bunu sonra ekleyebiliriz.
- **Fotoğraflar herkese açık depoda.** Adresi bilen görebilir. Yüz ve plaka içeren fotoğraf yüklenmemesini kullanıcılara hatırlat.
- Esri uydu görüntüsü okul projesi için uygundur, kaynak ekranda belirtilir.
