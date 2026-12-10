/* sa-nav.js — shared nav, language toggle, mobile menu. */
(function () {
  var links = [
    { href: 'index.html', en: 'Home', es: 'Inicio' },
    { href: 'catalog.html', en: 'The system', es: 'La solución' },
    { href: 'index.html#sectores', en: 'Sectors', es: 'Sectores' },
    { href: 'about.html', en: 'About', es: 'Nosotros' },
    { href: 'contact.html', en: 'Diagnosis', es: 'Diagnóstico', cta: true }
  ];

  var current = location.pathname.split('/').pop() || 'index.html';

  var items = links.map(function (l) {
    var file = l.href.split('#')[0];
    var active = (!l.cta && file === current && l.href.indexOf('#') === -1) ? ' class="active"' : '';
    if (l.cta) active = ' class="nav-cta' + (file === current ? ' active' : '') + '"';
    return '<a href="' + l.href + '"' + active + '>' +
             '<span data-lang="en">' + l.en + '</span>' +
             '<span data-lang="es">' + l.es + '</span>' +
           '</a>';
  }).join('');

  var html =
    '<a class="skip" href="#contenido">' +
      '<span data-lang="en">Skip to content</span>' +
      '<span data-lang="es">Saltar al contenido</span>' +
    '</a>' +
    '<nav>' +
      '<a class="nav-logo" href="index.html"><span class="logo-simple">simple</span><span class="logo-auto">auto</span></a>' +
      '<div class="nav-center">' + items + '</div>' +
      '<button class="hamburger" type="button" aria-expanded="false" onclick="toggleMobileNav()"><span></span><span></span><span></span></button>' +
      '<div class="nav-controls">' +
        '<div class="lang-toggle" role="group" aria-label="Language">' +
          '<button class="lang-btn" type="button" onclick="setLang(\'en\')">EN</button>' +
          '<button class="lang-btn" type="button" onclick="setLang(\'es\')">ES</button>' +
        '</div>' +
      '</div>' +
    '</nav>';

  document.currentScript.insertAdjacentHTML('beforebegin', html);

  var anchor = document.querySelector('main') || document.querySelector('section');
  if (anchor && !document.getElementById('contenido')) anchor.id = 'contenido';

  window.setLang = function (l) {
    document.body.classList.remove('lang-en', 'lang-es');
    document.body.classList.add('lang-' + l);
    document.documentElement.lang = l;
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var on = btn.textContent === l.toUpperCase();
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var burger = document.querySelector('.hamburger');
    if (burger) burger.setAttribute('aria-label', l === 'en' ? 'Menu' : 'Menú');
    if (window.SA && SA.saveLang) SA.saveLang(l);
    document.dispatchEvent(new CustomEvent('sa-lang'));
  };

  window.toggleMobileNav = function () {
    var panel = document.querySelector('.nav-center');
    var burger = document.querySelector('.hamburger');
    var open = panel.classList.toggle('mobile-open');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  };

  document.querySelectorAll('.nav-center a').forEach(function (link) {
    link.addEventListener('click', function () {
      document.querySelector('.nav-center').classList.remove('mobile-open');
      var burger = document.querySelector('.hamburger');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelector('.nav-center').classList.remove('mobile-open');
    var burger = document.querySelector('.hamburger');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
  });

  setLang(window.SA && SA.getLang ? SA.getLang() : 'es');
})();
