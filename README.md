# Mehbur07 — Kişisel Site

Mehmet Burak ŞAHİN'in (Mehbur07) kişisel sitesi: projeler, Minecraft modları, sosyal medya ve iletişim.

🌐 **Adres:** https://mehbur07.github.io

> Durum: **v1.0.0 yayında** — Site Türkçe ve İngilizce, arama motorlarına açık ve Google Search Console'a bağlı; launcher (Windows + Linux) ve 4 mod GitHub Releases üzerinden indirilebiliyor; iletişim formu mesajları e-postaya iletiyor. Değişiklik geçmişi için [CHANGELOG.md](CHANGELOG.md), fazlar için [ROADMAP.md](ROADMAP.md).

## Kullanılan teknolojiler

- Düz **HTML, CSS ve JavaScript** (framework yok, derleme adımı yok)
- Yayın: **GitHub Pages** (`main` branch'indeki dosyalar olduğu gibi yayınlanır)
- İndirilebilir dosyalar (launcher, modlar): **GitHub Releases**

## Bilgisayarda çalıştırma

Kurulum gerekmez. İki yol var:

1. **En basit:** `index.html` dosyasına çift tıklayıp tarayıcıda açın.
2. **Yerel sunucu ile** (sayfalar arası linkler gerçek sitedeki gibi çalışır):
   ```bash
   python -m http.server 8000
   ```
   Ardından tarayıcıda http://localhost:8000 adresini açın.

## Klasör yapısı

```
index.html               Ana sayfa (giriş + bölüm kartları)
projelerim.html          Hazır projeler ve üzerinde çalışılan projeler
proje-*.html             Proje detay sayfaları (launcher ve 4 mod): özellikler, görüntüler, kurulum, SHA-256
hakkimda.html            Hakkımda ve hedefler
sosyal-medya.html        Sosyal medya hesapları
iletisim.html            İletişim kanalları
tasarim.html             Tasarım vitrini (bütün bileşenlerin önizlemesi, arama motorlarına kapalı)
404.html                 "Sayfa bulunamadı" sayfası (GitHub Pages olmayan adreslerde otomatik gösterir)
favicon.ico              Sekme ikonu (16/32/48 px)
robots.txt, sitemap.xml  Arama motorları için tarama kuralları ve sayfa listesi
assets/icons/            Marka ikonları (Simple Icons v13.21.0, CC0 lisanslı)
assets/css/style.css     Ortak stil: renkler, yazı tipleri, düğmeler, kartlar, menü
assets/js/main.js        Menü ve alt bilgi, tema düğmesi, dil seçimi, pixel M07, parçacık efekti
assets/js/translations.js  TR/EN metinleri
assets/img/              Siteye giren (küçültülmüş) görseller; og-image.jpg = link paylaşılınca çıkan 1200x630 kart
assets/img/og/           Proje detay sayfalarının kendi paylaşım kartları (1200x630); bu bilgisayarda kaynak-gorseller/make_og.py ile yeniden üretilir
assets/img/projeler/     Detay sayfalarındaki ekran görüntüleri, eşya dokuları ve oyun videoları (+ kapak resimleri)
ROADMAP.md               Proje fazları
PROGRESS.md              Oturumlar arası ilerleme notları
CHANGELOG.md             Değişiklik geçmişi
kaynak-gorseller/        Logoların orijinalleri (git'e girmez, sadece bu bilgisayarda)
```

## Sık yapılan düzenlemeler

- **Renkleri değiştirmek:** `assets/css/style.css` dosyasının en üstündeki değişkenler (`--yellow`, `--purple` vb.). Açık temanın renkleri hemen altındaki `[data-theme="light"]` bölümünde.
- **Menüye sayfa eklemek:** `assets/js/main.js` içindeki `NAV` listesine bir satır ekle, metnini `translations.js` dosyasına iki dilde yaz.
- **Sosyal medya linkleri:** `assets/js/main.js` içindeki `SOCIALS` listesi. Ana sayfadaki yapılandırılmış verinin (`application/ld+json`) `sameAs` listesini de güncelle.
- **Yeni sayfa eklemek:** Var olan bir sayfayı kopyala; `<head>` içindeki `canonical`, `og:title`, `og:description`, `og:url` değerlerini yeni sayfaya göre değiştir ve sayfayı `sitemap.xml`'e ekle.
- **Bir yazıyı çevrilebilir yapmak:** HTML'de etikete `data-i18n="anahtar"` ekle (Türkçesi HTML'de kalır), İngilizcesini `translations.js` içindeki `en` bölümüne aynı anahtarla yaz. Görsel açıklaması (`alt`) gibi bir özellik için `data-i18n-attr="alt:anahtar"` kullan. Bir yazının İngilizcesi yazılmazsa İngilizce modda Türkçesi görünür; sayfa bozulmaz.
- **Yeni proje kartı eklemek:** `projelerim.html` içinde mevcut bir `<article class="card project-card">` bloğunu kopyalayıp düzenle. Logoyu `assets/img/` klasörüne küçültülmüş olarak koy (256×256 yeterli). İndirilecek dosyası olmayan, tarayıcıda açılan bir site/web uygulamasıysa "İndir" ve "Sürüm Notları" yerine `data-i18n="projects.visit"` ile "Siteye Git" düğmesi kullan (örnek: VirtualMOS kartı).
- **Arka plandaki parçacık ağı:** Ana sayfadaki sahnede çalışan ağın aynısı bütün sayfalarda içeriğin arkasında durur (`assets/js/main.js` → `startParticles` / `startAmbientParticles`). Nokta sayısı `count`, çizgi mesafesi `LINK`, renkler `DARK` / `LIGHT` satırlarında (açık temada hem sahne hem arka plan `LIGHT` kullanır). "Hareketi azalt" ayarı açık olanlarda noktalar sabit durur.
- **Detay sayfasına ekran görüntüsü eklemek:** `.gallery` içine `<figure><a href="resim"><img …></a><figcaption>…</figcaption></figure>` ekle. Tıklayınca resim aynı sayfada büyük açılır (lightbox: `assets/js/main.js` → `setupLightbox`); ok tuşları ve telefonda kaydırma ile resimler arasında geçilir. JavaScript çalışmazsa link resmi yeni sekmede açar.
- **Bir projeye "STABİL DEĞİL" bandı eklemek:** Karta `card--taped` sınıfını ve içine `<div class="tape" aria-hidden="true">STABİL DEĞİL ⚠ …</div>` ekle; açısı otomatik ayarlanır.

## "Yayındayım" etiketi

Kick, Twitch veya YouTube'da canlı yayındayken üst menüdeki logonun ve ana sayfadaki pixel M07 yazısının üstünde neon lime "YAYINDAYIM" etiketi çıkar; tıklayınca yayın yeni sekmede açılır. Yayında değilken hiç görünmez.

- **Kick:** site açıkken her 2 dakikada bir `kick.com/api/v2/channels/mehbur07` adresine sorulur.
- **Twitch:** aynı sıklıkla, ücretsiz DecAPI hizmeti üzerinden (`decapi.me/twitch/uptime/mehbur07`).
- **YouTube:** anahtarsız tarayıcıdan öğrenilemediği için `.github/workflows/live-status.yml` her ~10 dakikada bir `.github/scripts/youtube_live.py` betiğini çalıştırır; sonuç `live-status` branch'indeki `live.json` dosyasına yazılır, site bu dosyayı okur. Bu yüzden YouTube'da etiket birkaç dakika gecikmeyle çıkar. 40 dakikadan eski "yayında" bilgisi yok sayılır.
- Kanal adresleri `assets/js/main.js` içindeki `LIVE_SOURCES` listesinde. Kanal adı değişirse orayı ve workflow'daki `Mehbur07` yazısını güncelle.
- GitHub, uzun süre hiç commit gelmeyen repolarda zamanlanmış workflow'ları 60 gün sonra durdurur; durursa Actions sekmesinden "Yayın durumu (YouTube)" iş akışını yeniden etkinleştir.
- Ziyaretçinin tarayıcısı bu kontrol için kick.com, decapi.me ve raw.githubusercontent.com adreslerine istek gönderir.

## Yayına alma

`main` branch'ine merge edilen her değişiklik birkaç dakika içinde otomatik olarak https://mehbur07.github.io adresinde yayınlanır. `main` korumalıdır; değişiklikler Pull Request ile girer.

## Yeni sürüm yayınlama (launcher / mod)

Dosyalar repoya konmaz, her sürüm ayrı bir GitHub Release olarak yüklenir. Etiket (tag) biçimi `<proje>-v<sürüm>`:
`mehburmc-launcher-v0.37.0`, `deathnote-v1.0.0`, `irongolemtroll-v1.0.0`, `garipseylermc-v0.1.0`, `mehburity-v0.1.0`.

Launcher'ın Windows (`.exe`) ve Linux (`.deb`) dosyaları aynı sürümün Release'inde durur. Projelerim'de launcher'ın tek kartı vardır: "İndir" düğmesi Windows, Linux ve Android dosyalarının, "Git" düğmesi tanıtım sitesi ile kütüphane sitesinin olduğu pencereyi açar (`projelerim.html` sonundaki `mmc-indir` ve `mmc-git`). Yeni sürümde iki dosyayı da aynı Release'e yükle (`gh release upload <tag> dosya`).

```bash
gh release create deathnote-v1.1.0 --target main --title "Death Note v1.1.0" --notes-file notlar.md deathnote-1.1.0.jar
```

Sonra `projelerim.html` içinde o kartın sürüm satırını ve "İndir" bağlantısını (`releases/download/<tag>/<dosya>`) yeni etikete göre güncelle. Launcher'da indirme bağlantıları, sürümler ve boyutlar `mmc-indir` penceresindedir.

"Sürüm Notları" düğmesi GitHub'a değil, sitedeki proje detay sayfasına (`proje-*.html`) gider. Yeni sürümde o sayfada da şunları güncelle: üstteki "İndir" bağlantıları ve sürüm satırı, "Bu sürümde yeni" maddeleri (launcher), Linux kurulum komutundaki dosya adı, "Dosyayı doğrulama" bölümündeki SHA-256 değerleri (`gh release view <tag> --json assets` ile görülür) ve sağdaki "Bilgiler" kutusundaki sürüm ile yayın tarihi. Değişen yazıların İngilizcesini `translations.js` içindeki `pd.` ile başlayan anahtarlarda güncellemeyi unutma.

Detay sayfalarındaki oyun videoları `preload="none"` ile eklenir: sayfa açılırken yalnızca kapak resmi (`*-poster.jpg`) iner, video oynat'a basınca yüklenir.

## İletişim formu (Web3Forms)

`iletisim.html` içindeki form mesajları [Web3Forms](https://web3forms.com) aracılığıyla e-postaya iletir. Erişim anahtarı formdaki gizli `access_key` alanında durur. Bu anahtar sayfa koduna konmak için tasarlanmıştır; gizli bir şifre değildir, yalnızca mesajların hangi e-postaya gideceğini belirtir. Anahtarı değiştirmek için sadece o alanın değerini güncelle. Anahtar boş bırakılırsa form kendini kapatır. Ücretsiz plan aylık 250 mesajla sınırlıdır.
