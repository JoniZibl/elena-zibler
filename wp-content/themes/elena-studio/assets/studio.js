(function () {
  var header = document.querySelector('[data-es-header]');
  var burger = document.querySelector('[data-es-burger]');
  var hasHero = !!document.querySelector('.es-hero');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-solid', !hasHero || window.scrollY > 60);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (burger) {
    burger.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });
})();

/* Lightbox */
(function () {
  var lb = document.querySelector('[data-es-lb]');
  if (!lb) return;
  var img = lb.querySelector('[data-lb-img]'), cap = lb.querySelector('[data-lb-cap]');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-es-lightbox] a'));
  var idx = 0;
  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx];
    img.src = a.href; img.alt = a.dataset.title || '';
    cap.textContent = a.dataset.title || '';
  }
  function open(i) { show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { lb.hidden = true; document.body.style.overflow = ''; img.src = ''; }
  links.forEach(function (a, i) { a.addEventListener('click', function (e) { e.preventDefault(); open(i); }); });
  lb.querySelector('[data-lb-close]').onclick = close;
  lb.querySelector('[data-lb-prev]').onclick = function () { show(idx - 1); };
  lb.querySelector('[data-lb-next]').onclick = function () { show(idx + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null;
  });
})();

/* Vorher/Nachher-Regler */
document.querySelectorAll('[data-es-compare]').forEach(function (box) {
  var r = box.querySelector('input[type=range]');
  r.addEventListener('input', function () { box.style.setProperty('--pos', r.value + '%'); });
});
