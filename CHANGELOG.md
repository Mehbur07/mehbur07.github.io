# Changelog

Bu projedeki önemli değişiklikler bu dosyada tutulur.
Format [Keep a Changelog](https://keepachangelog.com/tr-TR/1.1.0/) esas alınır, sürümler [Semantic Versioning](https://semver.org/lang/tr/) kurallarına uyar.

## [Unreleased]

### Eklendi
- Kick, Twitch veya YouTube'da canlı yayındayken üst menüdeki logonun ve ana sayfadaki M07 yazısının üstünde neon lime "YAYINDAYIM" etiketi çıkıyor; tıklayınca yayın açılıyor (TR + EN). YouTube durumu GitHub Actions ile ~10 dakikada bir kontrol ediliyor.
- Proje detay sayfalarındaki ekran görüntülerine tıklayınca resim artık yeni sekmede değil, aynı sayfada büyük açılıyor; önceki/sonraki düğmeleri, klavye ok tuşları ve telefonda kaydırma ile resimler arasında geçilebiliyor (TR + EN).
- Proje detay sayfalarının linki Discord, X veya WhatsApp'ta paylaşılınca artık sitenin genel kartı yerine o projenin kendi logolu ve başlıklı önizleme resmi çıkıyor.

### Değişti
- MehburAI kartına "Tarayıcıda Dene" düğmesi eklendi (TR + EN); yapay zekânın yeni sitesini (https://mehburai.github.io) açar.
- MehburMC Launcher'ın Android sürümü 0.32.1'e güncellendi (giriş yapınca uygulamanın kapanması düzeltildi):
  "İndir" penceresindeki Android bağlantısı ve sürüm numarası.
- MehburAI v3.0 yayına çıktığı için kartı "Hazır Projeler"e taşındı: "STABİL DEĞİL" bandı kalktı, açıklaması yenilendi (TR + EN),
  "İndir", "Sürüm Notları" ve "Kaynak Kodu" düğmeleri eklendi. Ana sayfadaki sayaç "8 hazır · 5 geliştiriliyor" oldu.
- MehburAI kartının logosu v3.0 ile gelen yeni logoyla değişti (`assets/img/mehburai.jpg`).
- Projelerim'deki altı MehburMC kartı (Windows, Linux, Android, macOS, tanıtım sitesi, kütüphane) tek "MehburMC Launcher"
  kartında birleşti (TR + EN). "İndir" düğmesi Windows/Linux/Android seçeneklerini, "Git" düğmesi iki sitenin
  bağlantılarını açan bir pencere gösterir. Ana sayfadaki sayaç "7 hazır · 6 geliştiriliyor" oldu.
- MehburMC kartlarının logosu yenilendi (`assets/img/mehburmc.jpg`).
- MehburMC Launcher 0.37.0'a güncellendi (yeni logo ve uygulama simgesi): kartlar ve launcher detay sayfası
  (indirme bağlantıları, boyutlar, SHA-256, sürüm, tarih, "Bu sürümde yeni") ve EN çevirileri.
- MehburMC Launcher 0.36.1'e güncellendi (Şematikler sayfasındaki 3D önizleme düzeltmesi): kartlar ve launcher
  detay sayfası (indirme bağlantıları, SHA-256, sürüm ve tarih) yeni sürümü gösteriyor.
- MehburMC Launcher 0.36.0'a güncellendi (yeni Şematikler sayfası, "Launcher'da aç" bağlantıları, güvenlik
  güncellemeleri): Windows ve Linux kartları, launcher detay sayfası (indirme bağlantıları, boyutlar, SHA-256,
  yayın tarihi, "Bu sürümde yeni") ve EN çevirileri yeni sürümü gösteriyor. Android kartı v0.32.0'da kaldı.

### Eklendi
- MehburMC Launcher, Death Note, Iron Golem Troll, Garip Şeyler MC ve Mehburity için sitenin içinde proje detay sayfaları açıldı (TR + EN): özellikler, kurulum adımları, gereksinimler, SHA-256 doğrulama ve sağda bir "Bilgiler" kutusu var. Launcher sayfasında ekran görüntüleri, Death Note'ta oyun videosu ve ekran görüntüleri, Iron Golem Troll'da oyun videosu, diğer modlarda eşya dokuları gösteriliyor.
- Projelerim'deki bu projelerin "Sürüm Notları" düğmeleri artık GitHub'a değil, bu detay sayfalarına gidiyor.
- Projelerim sayfasının "Üzerinde Çalıştığım Projeler" bölümüne MehburMC topluluğunun mod paylaşım sitesi
  "MehburMC Kütüphanesi" kartı eklendi (TR + EN); "Siteye Git" ve "Kaynak Kodu" düğmeleri var. Ana sayfadaki
  sayaç "10 hazır · 8 geliştiriliyor" oldu.
- Projelerim sayfasının "Üzerinde Çalıştığım Projeler" bölümüne ders çalışma planlayıcısı
  "HDV (Hadi Ders Vakti)" kartı logosuyla eklendi (TR + EN); ana sayfadaki sayaç "9 hazır · 8 geliştiriliyor" oldu.
- Projelerim sayfasının "Üzerinde Çalıştığım Projeler" bölümüne "MehburMC Launcher macOS Version"
  kartı eklendi (TR + EN); ana sayfadaki sayaç "8 hazır · 8 geliştiriliyor" oldu.
- Projelerim sayfasının "Üzerinde Çalıştığım Projeler" bölümüne Unity ile geliştirilen blok tabanlı 3D
  hayatta kalma oyunu "RunGame" kartı eklendi (TR + EN); ana sayfadaki sayaç "8 hazır · 7 geliştiriliyor" oldu.
- MehburMC Launcher kartlarına (Windows, Linux, Android) "Detaylar" düğmesi eklendi; launcher'ın
  tanıtım sitesine (https://mehburmc.github.io) gider (TR + EN).
- Projelerim sayfasına "MehburMC Launcher Android Version" kartı eklendi (TR + EN): İndir düğmesi
  .apk dosyasını indirir, Kaynak Kodu GitHub'a gider. Ana sayfadaki sayaç "8 hazır · 6 geliştiriliyor" oldu.
- Projelerim sayfasının "Üzerinde Çalıştığım Projeler" bölümüne MehburMC Launcher'ın tanıtım ve indirme
  sitesi "MehburMC Launcher-Site" kartı eklendi (TR + EN); ana sayfadaki sayaç "7 geliştiriliyor" oldu.

### Değiştirildi
- HDV (Hadi Ders Vakti) v1.0.0 yayına çıktığı için kartı "Hazır Projeler"e taşındı: "İndir" düğmesi Windows
  kurulum dosyasını (HDV-Kurulum.exe, her zaman en son sürüm) indirir; "Kurulum Rehberi" ve "Sürüm Notları"
  düğmeleri, "Masaüstü Uygulaması" rozeti ve güncel açıklama eklendi (TR + EN). Ana sayfadaki sayaç "10 hazır · 7 geliştiriliyor" oldu.
- VirtualMOS yayına çıktığı (v1.0.0) için kartı "Hazır Projeler"e taşındı; MehburOS logosu, açıklama ve
  "Siteye Git" (https://virtualmos.github.io) ile "Kaynak Kodu" düğmeleri eklendi (TR + EN). Ana sayfadaki sayaç "9 hazır · 7 geliştiriliyor" oldu.
- MehburMC Launcher-Site yayına çıktığı (v1.0.0) için kartı "Hazır Projeler"e taşındı; "Siteye Git"
  (https://mehburmc.github.io) ve "Kaynak Kodu" düğmeleri eklendi. Ana sayfadaki sayaç "7 hazır · 6 geliştiriliyor" oldu.
- Win11 Web kartı, proje VirtualMOS adıyla baştan yazıldığı için "Üzerinde Çalıştığım Projeler" bölümüne taşındı; siteye git ve kaynak kodu düğmeleri kaldırıldı.

### Düzeltildi
- Dışarı giden düğmelerdeki (örn. "Kaynak Kodu ↗") ok işareti artık ekran okuyucularda "kuzeydoğu oku" diye sesli okunmuyor; ok ekranda görünmeye devam ediyor.
- Win11 Web kartının resminde Windows logosuna benzeyen dört kare yerine Win11 Web'in kendi pencere simgesi kullanılıyor.

### Eklendi
- Ana sayfadaki giriş sahnesi (pixel M07, isim ve düğmeler) artık açık temada da açık renkli: beyaz-lavanta zemin, koyu yazılar, mor vurgular; sahnedeki parçacıklar da açık tema renkleriyle çiziliyor. Koyu tema aynı kaldı.
- Projelerim sayfasının "Hazır Projeler" bölümüne tarayıcıda çalışan Windows 11 simülasyonu Win11 Web'in kartı eklendi; "İndir" yerine siteyi açan "Siteye Git" ve "Kaynak Kodu" düğmeleri var. Ana sayfadaki proje sayacı "7 hazır" oldu.
- Ana sayfadaki sahnede bulunan, birbirine çizgilerle bağlanan neon sarı/mor parçacık ağı artık bütün sayfalarda arka planda dolaşıyor; içeriğin arkasında kalır, tıklamayı engellemez, açık temada beyaz zeminde görünsün diye koyu tonlarla çizilir.
- Hakkımda sayfasına "Projelerim açık kaynaklıdır." cümlesi eklendi; Projelerim sayfasında kodu açık olan her projenin kartına GitHub reposuna giden "Kaynak Kodu" düğmesi kondu (Death Note ve Mehburity repoları da herkese açıldı).
- Projelerim sayfasındaki "Üzerinde Çalıştığım Projeler" bölümüne logosuyla birlikte Mehbur's Mini Map kartı eklendi; ana sayfadaki proje sayacı "5 geliştiriliyor" oldu.
- Ana sayfadaki MehPiX kartının "Siteye Git" düğmesi artık yayındaki MehPiX sitesini (mehpix.github.io) açıyor; kartın rozeti "Yayında" oldu ve açıklaması sitenin gerçek içeriğine (yazılım stüdyosu, PyAI, Quiz) göre yenilendi.

### Değişti
- MehburMC Kütüphanesi kartı "Hazır Projeler" bölümüne taşındı: site v1.0.0 ile yayında, açıklaması şimdiki zamana göre güncellendi (TR + EN). Ana sayfadaki sayaç "11 hazır · 7 geliştiriliyor" oldu.
- Projelerim sayfasındaki MehburMC Launcher kartları (Windows ve Linux) launcher'ın 0.34.0 sürümüne güncellendi; bu sürümde ilk açılış daha hızlı ve modlu profillere tek tıkla performans modu kurulabiliyor.
- Projelerim'deki Win11 Web kartının açıklaması güncellendi: dosyalar artık cihazda oluşturulan "Win11 Web" klasörüne kaydediliyor.
- Mehbur's Mini Map ve MehburAI'ın kodları artık gizli; Projelerim sayfasındaki kartlarından "Kaynak Kodu" düğmesi kaldırıldı.
- Projelerim sayfasındaki MehburMC Launcher kartları (Windows ve Linux) launcher'ın 0.32.0 sürümüne güncellendi; bu sürümle launcher'dan yöneticilere mesaj yazılabiliyor.
- Eski Lovable sitesi (mehbur07.lovable.app) kapatıldı; site artık sadece mehbur07.github.io adresinde.
- Açık temada sarı artık koyu temadakiyle aynı neon sarı; mor süslemeler (çerçeve, rozet, parıltı) beyaza yakın neon lavanta, mor yazılar daha parlak bir neon mor oldu.

### Düzeltildi
- 404 (sayfa bulunamadı) sayfası, dosya bilgisayarda doğrudan açıldığında da tasarımı ve menüsüyle düzgün görünüyor; sitedeki görünüşü değişmedi.

## [1.0.0] - 2026-11-10

İlk tam sürüm: Lovable sitesinin yerine geçen, GitHub Pages üzerinde yayınlanan yeni site.

### Eklendi
- Proje iskeleti kuruldu: README, yol haritası, git ayar dosyaları.
- GitHub Pages'te yayınlanan geçici "yapım aşamasında" sayfası eklendi.
- Sitenin tasarım temeli kuruldu: neon sarı/mor renkler, açık/koyu tema, TR/EN dil seçimi, ortak menü ve alt bilgi.
- Ana sayfaya blok blok beliren pixel "M07" yazısı ve parçacık efekti eklendi; bileşenler için tasarım vitrini sayfası açıldı.
- Projelerim, Hakkımda, Sosyal Medya ve İletişim sayfaları eklendi; ana sayfaya bölüm kartları geldi.
- Projelerim sayfasında launcher, 4 Minecraft modu ve geliştirilen projeler listelendi; MehburAI kartına "STABİL DEĞİL" polis bandı eklendi.
- MehburMC Launcher ve 4 Minecraft modu GitHub Releases'e yüklendi; Projelerim sayfasındaki "İndir" ve "Sürüm Notları" düğmeleri çalışır hale geldi.
- Sitenin tamamı İngilizceye çevrildi: sayfa metinleri, sekme başlıkları, görsel açıklamaları ve MehburAI bandı ("NOT STABLE") artık EN seçilince İngilizce görünüyor.
- İletişim sayfasına mesaj formu eklendi: mesajlar Web3Forms aracılığıyla doğrudan e-postaya gelir, sonuç formun altında iki dilde gösterilir.
- Projelerim sayfasına "MehburMC Launcher Linux Version" kartı eklendi; Ubuntu 26.04 / MehburOS için .deb paketi launcher'ın v0.31.2 sürümüne yüklendi.
- Site arama motorlarına açıldı; sekme ikonu (favicon), link paylaşılınca çıkan önizleme kartı, site haritası ve sitenin tasarımında bir "Sayfa bulunamadı" (404) sayfası eklendi.
- Site Google Search Console'a bağlandı (sahiplik doğrulama etiketi eklendi).

[Unreleased]: https://github.com/Mehbur07/mehbur07.github.io/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Mehbur07/mehbur07.github.io/tree/v1.0.0
