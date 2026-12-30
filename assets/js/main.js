/* =========================================================
   Mehbur07 — Ortak JavaScript
   1) Menü (header) ve alt bilgi (footer) tek yerden bütün sayfalara eklenir
   2) Açık/koyu tema düğmesi
   3) TR/EN dil seçimi
   4) Pixel yazı (M07) çizimi
   5) Neon sahnedeki parçacık ağı + sitenin arka planında dolaşan neon sarı parçacıklar
   6) "STABİL DEĞİL" polis bandının açısı
   7) İletişim formu (Web3Forms)
   8) Açılır pencereler (Projelerim: "İndir" ve "Git")
   9) Galeri lightbox'ı: proje detay sayfalarındaki ekran görüntüleri aynı sayfada büyük açılır
  10) "Yayındayım" etiketi: Kick, Twitch veya YouTube'da canlı yayındayken logonun üstünde çıkar
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Ayarlar: menü ve sosyal medya linkleri ---------- */

  // Menüde görünecek sayfalar. Yeni sayfa eklenince buraya bir satır eklenir
  // ve menü yazısı translations.js dosyasına iki dilde yazılır.
  var NAV = [
    { key: 'nav.home', href: 'index.html', page: 'home' },
    { key: 'nav.projects', href: 'projelerim.html', page: 'projects' },
    { key: 'nav.about', href: 'hakkimda.html', page: 'about' },
    { key: 'nav.social', href: 'sosyal-medya.html', page: 'social' },
    { key: 'nav.contact', href: 'iletisim.html', page: 'contact' }
  ];

  var SOCIALS = [
    { name: 'Kick', url: 'https://kick.com/Mehbur07' },
    { name: 'Twitch', url: 'https://twitch.tv/Mehbur07' },
    { name: 'YouTube', url: 'https://youtube.com/@Mehbur07' },
    { name: 'Instagram', url: 'https://instagram.com/mehbur07' },
    { name: 'Discord', url: 'https://discord.gg/SkQXHFP2Q' },
    { name: 'X', url: 'https://x.com/RealMehbur07X' },
    { name: 'GitHub', url: 'https://github.com/Mehbur07' }
  ];

  var STORE_THEME = 'm07-theme';
  var STORE_LANG = 'm07-lang';
  var DICT = window.M07_TRANSLATIONS || { tr: {}, en: {} };
  var root = document.documentElement;

  // Tarayıcı hafızası (localStorage) bazı gizli modlarda çalışmaz; hata vermesin
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  // Çeviri bulunamazsa null döner; o zaman sayfadaki orijinal (Türkçe) metin kalır
  function t(key) {
    var lang = root.lang === 'en' ? 'en' : 'tr';
    var value = DICT[lang] && DICT[lang][key];
    if (value == null) value = DICT.tr[key];
    return value == null ? null : value;
  }

  // Sayfadaki orijinal Türkçe metinler (dil TR'ye dönünce geri yazmak için)
  var originals = new WeakMap();
  var originalAttrs = new WeakMap();

  /* ---------- İkonlar (SVG) ---------- */

  var ICON_SUN = '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var ICON_MOON = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

  /* ---------- 1) Header ve footer ---------- */

  function buildHeader(el) {
    var current = document.body.getAttribute('data-page');
    var links = NAV.map(function (item) {
      var active = item.page === current ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + active + ' data-i18n="' + item.key + '"></a></li>';
    }).join('');

    el.innerHTML =
      '<a class="skip-link" href="#main" data-i18n="skip"></a>' +
      '<div class="container header-inner">' +
        '<div class="brand-wrap">' +
          '<a class="brand" href="index.html" aria-label="Mehbur07">' +
            '<img src="assets/img/mehbur07-logo.jpg" alt="" width="40" height="40">' +
            '<span>MEHBUR<b>07</b></span>' +
          '</a>' +
          liveBadgeHtml('live-badge--header') +
        '</div>' +
        '<nav class="site-nav" id="site-nav" data-i18n-attr="aria-label:nav.label">' +
          '<ul>' + links + '</ul>' +
        '</nav>' +
        '<div class="header-controls">' +
          '<div class="lang-switch" role="group" data-i18n-attr="aria-label:lang.label">' +
            '<button type="button" data-lang="tr" lang="tr">TR</button>' +
            '<button type="button" data-lang="en" lang="en">EN</button>' +
          '</div>' +
          '<button type="button" class="icon-btn theme-toggle">' + ICON_SUN + ICON_MOON + '</button>' +
          '<button type="button" class="icon-btn nav-toggle" aria-expanded="false" aria-controls="site-nav" data-i18n-attr="aria-label:nav.menu">' + ICON_MENU + '</button>' +
        '</div>' +
      '</div>';

    // Mobil menü aç/kapat
    var toggle = el.querySelector('.nav-toggle');
    var nav = el.querySelector('.site-nav');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });

    el.querySelector('.theme-toggle').addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });

    el.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () { setLang(btn.getAttribute('data-lang')); });
    });
  }

  function buildFooter(el) {
    var socials = SOCIALS.map(function (s) {
      return '<li><a class="social-chip" href="' + s.url + '" target="_blank" rel="noopener">' + s.name + '</a></li>';
    }).join('');

    el.innerHTML =
      '<div class="container footer-inner">' +
        '<div class="footer-brand">' +
          '<a class="brand" href="index.html" aria-label="Mehbur07">' +
            '<img src="assets/img/mehbur07-logo.jpg" alt="" width="40" height="40" loading="lazy">' +
            '<span>MEHBUR<b>07</b></span>' +
          '</a>' +
          '<p data-i18n="footer.tagline"></p>' +
        '</div>' +
        '<ul class="social-list" data-i18n-attr="aria-label:footer.social">' + socials + '</ul>' +
        '<p class="footer-copy">© ' + new Date().getFullYear() + ' Mehbur07. <span data-i18n="footer.rights"></span></p>' +
      '</div>';
  }

  /* ---------- 2) Tema ---------- */

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    store(STORE_THEME, theme);
    updateThemeButton();
  }

  function updateThemeButton() {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    var isLight = root.getAttribute('data-theme') === 'light';
    var label = t(isLight ? 'theme.toDark' : 'theme.toLight') || '';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  /* ---------- 3) Dil ---------- */

  function setLang(lang) {
    lang = lang === 'en' ? 'en' : 'tr';
    root.lang = lang;
    store(STORE_LANG, lang);
    applyTranslations();
  }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.textContent);
      var value = t(el.getAttribute('data-i18n'));
      el.textContent = value == null ? originals.get(el) : value;
    });
    // Örnek: data-i18n-attr="aria-label:nav.label"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim();
        if (!originalAttrs.has(el)) originalAttrs.set(el, {});
        var saved = originalAttrs.get(el);
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr) || '';
        var value = t(parts[1].trim());
        el.setAttribute(attr, value == null ? saved[attr] : value);
      });
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === root.lang));
    });
    updateThemeButton();
    renderLive();
  }

  /* ---------- 4) Pixel yazı ---------- */

  // Her harf 5 sütun x 7 satır; "1" dolu blok, "." boşluk
  var GLYPHS = {
    'M': ['1...1', '11.11', '1.1.1', '1.1.1', '1...1', '1...1', '1...1'],
    '0': ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
    '7': ['11111', '....1', '...1.', '..1..', '..1..', '..1..', '..1..'],
    '4': ['...1.', '..11.', '.1.1.', '1..1.', '11111', '...1.', '...1.']   // 404 sayfası için
  };

  function buildPixelText(el) {
    var text = (el.getAttribute('data-pixel') || '').toUpperCase();
    var cell = 10;   // bir bloğun boyutu
    var gap = 1.4;   // bloklar arası boşluk
    var rects = [];
    var col = 0;
    var i = 0;

    text.split('').forEach(function (ch, index) {
      var glyph = GLYPHS[ch];
      if (!glyph) return;
      if (index > 0) col += 1; // harfler arası 1 blok boşluk
      glyph.forEach(function (row, y) {
        row.split('').forEach(function (bit, x) {
          if (bit !== '1') return;
          rects.push('<rect x="' + ((col + x) * cell) + '" y="' + (y * cell) + '" width="' + (cell - gap) +
            '" height="' + (cell - gap) + '" rx="1.2" style="--i:' + (i++) + '"/>');
        });
      });
      col += 5;
    });

    var w = col * cell - gap;
    var h = 7 * cell - gap;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', text);
    el.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + rects.join('') + '</svg>';
  }

  /* ---------- 5) Parçacık ağı ---------- */

  // Renkler temaya göre seçilir: açık temada (sahne ve sayfa zemini beyazken)
  // görünsün diye koyu sarı/mor kullanılır.
  function startParticles(canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var w = 0, h = 0, pts = [], raf = 0, running = false;
    var LINK = 110; // bu mesafeden yakın noktalar çizgiyle bağlanır

    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(60, (w * h) / 11000));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.6 + 0.6,
          purple: Math.random() >= 0.7
        });
      }
      draw();
    }

    var DARK = { y: '255,230,46', p: '157,77,255', line: .22 };
    var LIGHT = { y: '217,180,0', p: '127,44,255', line: .35 };

    function draw() {
      var col = root.getAttribute('data-theme') === 'light' ? LIGHT : DARK;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        for (var j = i + 1; j < pts.length; j++) {
          var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.strokeStyle = 'rgba(' + col.y + ',' + ((1 - d / LINK) * col.line).toFixed(3) + ')';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }
      pts.forEach(function (p) {
        ctx.fillStyle = 'rgba(' + (p.purple ? col.p : col.y) + ',.85)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function step() {
      pts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; else if (p.y > h) p.y = 0;
      });
      draw();
      if (running) raf = requestAnimationFrame(step);
    }

    function play() { if (!running && !reduce) { running = true; raf = requestAnimationFrame(step); } }
    function pause() { running = false; cancelAnimationFrame(raf); }

    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    // Tema değişince renkler hemen güncellensin (hareket kapalıyken de)
    if ('MutationObserver' in window) {
      new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    }
    // Ekranda görünmüyorsa animasyonu durdur (pil ve işlemci tasarrufu)
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? play() : pause();
      }).observe(canvas);
    } else {
      play();
    }
  }

  /* ---------- 5b) Sitenin arka planındaki parçacık ağı ---------- */

  // Ana sayfadaki sahnede olan parçacık ağının aynısı, bütün sayfalarda içeriğin
  // arkasında ve ekrana sabit olarak durur (sayfa kayarken yerinde kalır).
  function startAmbientParticles() {
    var canvas = document.createElement('canvas');
    canvas.className = 'ambient-particles';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
    startParticles(canvas);
  }

  /* ---------- 6) Polis bandı ---------- */

  // Bant, kartın sol üst köşesinden sağ alt köşesine tam çapraz uzansın diye
  // açısı ve uzunluğu kartın boyutuna göre hesaplanır.
  function fitTape(tape) {
    var card = tape.parentElement;
    function fit() {
      var w = card.offsetWidth, h = card.offsetHeight;
      if (!w || !h) return;
      var angle = Math.atan2(h, w) * 180 / Math.PI;
      tape.style.width = Math.ceil(Math.sqrt(w * w + h * h) + 80) + 'px';
      tape.style.transform = 'translate(-50%, -50%) rotate(' + angle.toFixed(2) + 'deg)';
    }
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(card);
  }

  /* ---------- 7) İletişim formu ---------- */

  // Form sayfayı yenilemeden Web3Forms'a gönderilir, sonuç formun altında
  // gösterilir. JavaScript kapalıysa form normal yoldan yine gönderilir.
  function setupContactForm(form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var keyInput = form.querySelector('input[name="access_key"]');

    // Durum mesajı data-i18n ile yazılır; dil değişince kendiliğinden çevrilir
    function show(key, state) {
      status.setAttribute('data-i18n', key);
      status.textContent = t(key);
      if (state) status.setAttribute('data-state', state);
      else status.removeAttribute('data-state');
      status.hidden = false;
    }

    // Erişim anahtarı yazılmamışsa form kullanılamaz
    if (!keyInput || !keyInput.value.trim()) {
      button.disabled = true;
      show('form.notReady', 'error');
      return;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (button.disabled) return;   // çift tıklamada iki kez gönderme

      var data = {};
      new FormData(form).forEach(function (value, name) { data[name] = value; });

      button.disabled = true;
      show('form.sending');

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (json) {
            if (res.ok && json.success) {
              show('form.success', 'success');
              form.reset();
            } else {
              show('form.error', 'error');
            }
          });
        })
        .catch(function () { show('form.network', 'error'); })
        .then(function () { button.disabled = false; });
    });
  }

  /* ---------- 8) Açılır pencereler ---------- */

  // data-dialog="kimlik" yazan düğme, o kimlikteki <dialog> penceresini açar.
  // Esc ile kapanmayı ve odağın düğmeye geri dönmesini tarayıcı kendisi yapar.
  function setupDialog(button) {
    var dialog = document.getElementById(button.getAttribute('data-dialog'));
    if (!dialog) return;
    button.addEventListener('click', function () { dialog.showModal(); });
    dialog.querySelector('[data-dialog-close]').addEventListener('click', function () { dialog.close(); });
    // Pencerenin dışına (karartılmış alana) basınca da kapanır
    dialog.addEventListener('click', function (event) {
      if (event.target !== dialog) return;
      var box = dialog.getBoundingClientRect();
      var inside = event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) dialog.close();
    });
  }

  /* ---------- 9) Galeri lightbox'ı (proje detay sayfaları) ---------- */

  // .gallery içindeki resim linkine basınca resim aynı sayfada büyük açılır.
  // JavaScript çalışmazsa link eskisi gibi resmi yeni sekmede açar.
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

  function setupLightbox(galleries) {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.innerHTML =
      '<div class="lightbox__bar">' +
        '<p class="lightbox__count" aria-hidden="true"></p>' +
        '<button type="button" class="lightbox__btn lightbox__close">' + ICON_CLOSE + '</button>' +
      '</div>' +
      '<button type="button" class="lightbox__btn lightbox__nav lightbox__prev">' + ICON_PREV + '</button>' +
      '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__caption"></figcaption></figure>' +
      '<button type="button" class="lightbox__btn lightbox__nav lightbox__next">' + ICON_NEXT + '</button>' +
      // Resim değişince ekran okuyucu "3 / 6: resim açıklaması" diye haber verir
      '<p class="sr-only" aria-live="polite"></p>';
    document.body.appendChild(dialog);

    var img = dialog.querySelector('.lightbox__img');
    var caption = dialog.querySelector('.lightbox__caption');
    var count = dialog.querySelector('.lightbox__count');
    var live = dialog.querySelector('[aria-live]');
    var closeBtn = dialog.querySelector('.lightbox__close');
    var prevBtn = dialog.querySelector('.lightbox__prev');
    var nextBtn = dialog.querySelector('.lightbox__next');
    var items = [];
    var index = 0;
    var trigger = null;

    function show(i) {
      index = (i + items.length) % items.length;
      var link = items[index];
      var thumb = link.querySelector('img');
      var cap = link.closest('figure') && link.closest('figure').querySelector('figcaption');
      var text = cap ? cap.textContent : '';
      img.classList.add('is-loading');
      img.onload = function () { img.classList.remove('is-loading'); };
      img.src = link.getAttribute('href');
      if (img.complete) img.classList.remove('is-loading');   // önbellekteki resim hemen hazırdır
      img.alt = thumb ? thumb.alt : '';
      caption.textContent = text;
      count.textContent = (index + 1) + ' / ' + items.length;
      live.textContent = items.length > 1 ? count.textContent + (text ? ': ' + text : '') : text;
      // Sonraki resmi önceden indir ki geçiş beklemesin
      if (items.length > 1) new Image().src = items[(index + 1) % items.length].getAttribute('href');
    }

    function open(group, i, link) {
      items = group;
      trigger = link;
      // Düğme yazıları her açılışta o anki dilden okunur
      dialog.setAttribute('aria-label', t('lightbox.label') || 'Resim görüntüleyici');
      closeBtn.setAttribute('aria-label', t('lightbox.close') || 'Kapat');
      prevBtn.setAttribute('aria-label', t('lightbox.prev') || 'Önceki resim');
      nextBtn.setAttribute('aria-label', t('lightbox.next') || 'Sonraki resim');
      dialog.classList.toggle('lightbox--single', items.length < 2);
      show(i);
      root.classList.add('lightbox-open');   // arka sayfa kaymasın
      dialog.showModal();
      closeBtn.focus();
    }

    dialog.addEventListener('close', function () {
      root.classList.remove('lightbox-open');
      img.removeAttribute('src');
      if (trigger) trigger.focus();
    });
    closeBtn.addEventListener('click', function () { dialog.close(); });
    prevBtn.addEventListener('click', function () { show(index - 1); });
    nextBtn.addEventListener('click', function () { show(index + 1); });

    // Resmin, yazının ya da düğmelerin dışındaki boş alana basınca kapanır
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.classList.contains('lightbox__figure')) dialog.close();
    });

    dialog.addEventListener('keydown', function (event) {
      if (items.length < 2) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    });

    // Telefonda parmakla sağa/sola kaydırınca resim değişir
    var startX = null;
    dialog.addEventListener('touchstart', function (event) {
      startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    dialog.addEventListener('touchend', function (event) {
      if (startX === null || items.length < 2) return;
      var dx = event.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    galleries.forEach(function (gallery) {
      var links = Array.prototype.slice.call(gallery.querySelectorAll('a[href]'));
      links.forEach(function (link, i) {
        link.addEventListener('click', function (event) {
          // Ctrl/Cmd/orta tık ile yeni sekmede açmak isteyene dokunma
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
          event.preventDefault();
          open(links, i, link);
        });
      });
    });
  }

  /* ---------- 10) "Yayındayım" etiketi ---------- */

  // Kick ve Twitch'e site açıkken doğrudan sorulur (anında). YouTube anahtarsız
  // sorulamadığı için GitHub Actions her ~10 dakikada bir kanala bakıp sonucu
  // "live-status" branch'indeki live.json dosyasına yazar (.github/workflows/live-status.yml).
  // Sıra önemli: aynı anda iki yerde yayındaysan ilk sıradaki platformun linki kullanılır.
  var LIVE_SOURCES = [
    { name: 'Kick', url: 'https://kick.com/Mehbur07', api: 'https://kick.com/api/v2/channels/mehbur07', type: 'json',
      check: function (data) { return !!(data && data.livestream && data.livestream.is_live === true); } },
    { name: 'Twitch', url: 'https://twitch.tv/Mehbur07', api: 'https://decapi.me/twitch/uptime/mehbur07', type: 'text',
      // DecAPI yayındayken "1 hour, 5 minutes" gibi süre yazar; "offline" ya da hata mesajı yayında sayılmaz
      check: function (text) { return /\b\d+\s+(second|minute|hour|day)s?\b/i.test(text) && !/offline|error|not found/i.test(text); } },
    { name: 'YouTube', url: 'https://www.youtube.com/@Mehbur07/live',
      api: 'https://raw.githubusercontent.com/Mehbur07/mehbur07.github.io/live-status/live.json', type: 'json',
      check: function (data) {
        var yt = data && data.youtube;
        if (!yt || yt.live !== true) return false;
        // Actions durursa eski "yayında" bilgisi takılı kalmasın: 40 dakikadan eskiyse yok say
        var checked = Date.parse(yt.checked);
        var age = Date.now() - checked;
        if (!isFinite(checked) || age > 40 * 60 * 1000 || age < -5 * 60 * 1000) return false;
        // Video adresi sadece beklenen biçimdeyse kullanılır, yoksa kanalın /live sayfası
        return /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(yt.url || '') ? yt.url : true;
      } }
  ];
  var LIVE_EVERY = 2 * 60 * 1000;   // site açıkken 2 dakikada bir kontrol
  var liveState = null;             // { name, url } ya da null (yayında değil)
  var liveRound = 0;
  var liveLastRun = 0;

  function liveBadgeHtml(extraClass) {
    return '<a class="live-badge ' + extraClass + '" data-live-badge target="_blank" rel="noopener noreferrer" hidden>' +
      '<span class="live-badge__dot" aria-hidden="true"></span>' +
      '<span class="live-badge__text">Yayındayım</span>' +
      '<span class="live-badge__platform" lang="en" aria-hidden="true"></span>' +
    '</a>';
  }

  // Zaman aşımlı istek: cevap 8 saniyede gelmezse vazgeçilir, sayfa takılmaz
  function liveFetch(source) {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : 0;
    return fetch(source.api, { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return source.type === 'json' ? res.json() : res.text();
      })
      .then(function (data) {
        clearTimeout(timer);
        var result = source.check(data);
        if (!result) return null;
        return { name: source.name, url: typeof result === 'string' ? result : source.url };
      })
      .catch(function () { clearTimeout(timer); return null; });   // hata = yayında değil say
  }

  function checkLive() {
    if (typeof fetch !== 'function') return;
    var round = ++liveRound;
    liveLastRun = Date.now();
    Promise.all(LIVE_SOURCES.map(liveFetch)).then(function (results) {
      if (round !== liveRound) return;   // daha yeni bir kontrol başladıysa eski cevabı at
      liveState = null;
      for (var i = 0; i < results.length; i++) { if (results[i]) { liveState = results[i]; break; } }
      renderLive();
    });
  }

  // Etiketleri o anki duruma ve dile göre günceller (dil değişince de çağrılır)
  function renderLive() {
    document.querySelectorAll('[data-live-badge]').forEach(function (badge) {
      if (!liveState) { badge.hidden = true; badge.removeAttribute('href'); return; }
      badge.href = liveState.url;
      badge.querySelector('.live-badge__text').textContent = t('live.label') || 'Yayındayım';
      badge.querySelector('.live-badge__platform').textContent = liveState.name;
      badge.setAttribute('aria-label', (t('live.watch') || 'Yayındayım: {platform} üzerinden izle (yeni sekmede açılır)')
        .replace('{platform}', liveState.name));
      badge.hidden = false;
    });
  }

  function setupLive() {
    // Ana sayfadaki sahnede pixel M07 yazısının üstüne büyük etiket
    var m07 = document.querySelector('.hero [data-pixel="M07"]');
    if (m07) m07.insertAdjacentHTML('beforebegin', liveBadgeHtml('live-badge--hero'));
    if (!document.querySelector('[data-live-badge]')) return;
    checkLive();
    setInterval(function () { if (document.visibilityState !== 'hidden') checkLive(); }, LIVE_EVERY);
    // Başka sekmeden dönünce, son kontrol 1 dakikadan eskiyse hemen tekrar bak
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && Date.now() - liveLastRun > 60 * 1000) checkLive();
    });
  }

  /* ---------- Başlat ---------- */

  var header = document.querySelector('[data-layout="header"]');
  var footer = document.querySelector('[data-layout="footer"]');
  if (header) buildHeader(header);
  if (footer) buildFooter(footer);

  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', 'dark');
  root.lang = root.lang === 'en' ? 'en' : 'tr';
  applyTranslations();

  document.querySelectorAll('[data-pixel]').forEach(buildPixelText);
  document.querySelectorAll('canvas.particles').forEach(function (c) { startParticles(c); });
  startAmbientParticles();
  document.querySelectorAll('.tape').forEach(fitTape);
  document.querySelectorAll('[data-contact-form]').forEach(setupContactForm);
  document.querySelectorAll('[data-dialog]').forEach(setupDialog);
  // Sadece resim linki olan galeriler (doku galerisinde link yok); çok eski tarayıcıda link yeni sekmede açar
  var galleries = Array.prototype.filter.call(document.querySelectorAll('.gallery'), function (g) { return g.querySelector('a[href]'); });
  if (galleries.length && typeof HTMLDialogElement === 'function') setupLightbox(galleries);
  setupLive();
})();
