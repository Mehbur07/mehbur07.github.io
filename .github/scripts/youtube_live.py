"""YouTube kanalının şu an canlı yayında olup olmadığını bulur ve live.json dosyasına yazar.

GitHub Actions (.github/workflows/live-status.yml) bunu her ~10 dakikada bir çalıştırır.
Sitedeki "Yayındayım" etiketi bu dosyayı okur (assets/js/main.js -> LIVE_SOURCES).
API anahtarı gerekmez: kanalın herkese açık /live sayfasına bakılır.

Kullanım: python youtube_live.py <kanal_adi> <live.json yolu>
"""
import datetime
import json
import os
import re
import sys
import urllib.request

HANDLE, OUT = sys.argv[1], sys.argv[2]
LIVE_PAGE = f'https://www.youtube.com/@{HANDLE}/live'


def is_live_now():
    """(yayında_mı, video_adresi) döner. Sayfa okunamazsa hata fırlatır."""
    req = urllib.request.Request(LIVE_PAGE, headers={
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
        'Cookie': 'CONSENT=YES+1; SOCS=CAI',   # çerez onay sayfası çıkmasın
    })
    html = urllib.request.urlopen(req, timeout=15).read().decode('utf-8', 'replace')
    # /live sayfası yayın yokken de planlanmış bir yayına yönlenebilir; bu yüzden
    # sadece video adresine değil, sayfadaki "şu an canlı" işaretine de bakılır.
    canon = re.search(r'<link rel="canonical" href="(https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11})"', html)
    live = bool(canon) and re.search(r'"isLiveNow"\s*:\s*true', html) is not None
    return live, (canon.group(1) if live else None)


def main():
    old = {}
    if os.path.exists(OUT):
        try:
            with open(OUT, encoding='utf-8') as f:
                saved = json.load(f)
            old = saved.get('youtube') if isinstance(saved, dict) else None
        except (ValueError, OSError):
            old = None
        if not isinstance(old, dict):   # dosya beklenmedik biçimdeyse sıfırdan başla
            old = {}

    try:
        live, url = is_live_now()
    except Exception as exc:   # ağ hatası vb.: dosyaya dokunma, site eski bilgiyi 40 dk sonra zaten yok sayar
        print(f'::warning::YouTube sayfası okunamadı: {exc}')
        return

    # Yayında değilken ve durum değişmediyse dosya aynı kalır (gereksiz commit olmaz).
    # Yayındayken "checked" her seferinde güncellenir ki site bilginin taze olduğunu bilsin.
    if not live and old.get('live') is False:
        print('Yayında değil (değişiklik yok)')
        return

    data = {'youtube': {
        'live': live,
        'url': url,
        'checked': datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace('+00:00', 'Z'),
    }}
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print('Yayında: ' + url if live else 'Yayında değil')


if __name__ == '__main__':
    main()
