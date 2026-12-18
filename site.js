/* Theme + language toggles. No dependencies. */
(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme');
  var langBtn = document.getElementById('lang');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var year = document.getElementById('yr');

  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'ar';

  var COPY = {
    ar: {
      themeToDark: 'الوضع الليلي',
      themeToLight: 'الوضع النهاري',
      langSwitch: 'Switch to English'
    },
    en: {
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      langSwitch: 'التبديل إلى العربية'
    }
  };

  function theme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function paintTheme(t) {
    root.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? COPY[lang].themeToLight : COPY[lang].themeToDark);
    if (themeMeta) themeMeta.setAttribute('content', t === 'dark' ? '#0b0d10' : '#f5f3ee');
  }

  function paintLang(l) {
    lang = l;
    var ar = l === 'ar';
    root.setAttribute('lang', ar ? 'ar' : 'en');
    root.setAttribute('dir', ar ? 'rtl' : 'ltr');

    var nodes = document.querySelectorAll('[data-ar]');
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute(ar ? 'data-ar' : 'data-en');
      if (value) nodes[i].textContent = value;
    }

    if (langBtn) {
      langBtn.textContent = ar ? 'EN' : 'AR';
      langBtn.setAttribute('aria-label', COPY[ar ? 'ar' : 'en'].langSwitch);
    }
    paintTheme(theme());
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = theme() === 'dark' ? 'light' : 'dark';
      paintTheme(next);
      try { localStorage.setItem('mt-theme', next); } catch (e) {}
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      var next = lang === 'ar' ? 'en' : 'ar';
      paintLang(next);
      try { localStorage.setItem('mt-lang', next); } catch (e) {}
    });
  }

  if (year) year.textContent = String(new Date().getFullYear());

  paintLang(lang);
})();
