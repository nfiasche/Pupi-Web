/* Menú del sitio: desplegable de Servicios, página/sección activa y, si la página no trae sus propios
   scripts, hamburguesa y estado "scrolled". Se carga con defer en todas las páginas públicas. */
(function () {
  var bar = document.getElementById('navBar');
  if (!bar) return;

  /* Hamburguesa y estado scrolled: las páginas con data-nav-inline ya los traen en su propio script */
  if (!bar.hasAttribute('data-nav-inline')) {
    var toggle = document.getElementById('navToggle');
    var links = document.getElementById('navLinks');
    if (toggle && links) {
      toggle.addEventListener('click', function () { links.classList.toggle('open'); });
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { links.classList.remove('open'); });
      });
    }
    var on = false, ticking = false;
    var upd = function () {
      if (!on && window.scrollY > 32) { on = true; bar.classList.add('scrolled'); }
      else if (on && window.scrollY < 12) { on = false; bar.classList.remove('scrolled'); }
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(upd); }
    }, { passive: true });
    upd();
  }

  /* Desplegable de Servicios */
  document.querySelectorAll('.ndrop').forEach(function (d) {
    var btn = d.querySelector('.ndrop-btn');
    var menu = d.querySelector('.ndrop-menu');
    if (!btn || !menu) return;
    var set = function (open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      set(!menu.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
      if (!d.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); }
    });
  });

  /* Página actual dentro del desplegable */
  var file = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.ndrop-menu a').forEach(function (a) {
    if (a.getAttribute('href') === file) {
      a.setAttribute('aria-current', 'page');
      var btn = a.closest('.ndrop').querySelector('.ndrop-btn');
      if (btn) btn.classList.add('on');
    }
  });

  /* Sección activa en la home: se marca según la sección que está en el centro de la pantalla */
  if (file !== 'index.html' || !('IntersectionObserver' in window)) return;
  var map = {
    servicios: bar.querySelector('.ndrop-btn'),
    experiencias: bar.querySelector('a[href$="#experiencias"]'),
    reservar: bar.querySelector('a[href$="#reservar"]')
  };
  var clear = function () {
    bar.querySelectorAll('.on').forEach(function (el) { el.classList.remove('on'); });
  };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = map[en.target.id];
      if (!el) return;
      clear();
      el.classList.add('on');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(map).forEach(function (id) {
    var sec = document.getElementById(id);
    if (sec) io.observe(sec);
  });
})();
