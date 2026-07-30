// Interações do site — Simone de Lima Inácio
document.addEventListener('DOMContentLoaded', function () {
  // 1) Animações de entrada
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('reveal-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('reveal-visible'); });
  }

  // 2) FAQ (acordeão)
  document.querySelectorAll('button[aria-expanded]').forEach(function (btn) {
    var panel = btn.nextElementSibling;
    var icon = btn.querySelector('svg');
    if (!panel) return;
    var card = btn.parentElement;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      // fecha os outros
      document.querySelectorAll('button[aria-expanded="true"]').forEach(function (o) {
        if (o === btn || !o.nextElementSibling) return;
        o.setAttribute('aria-expanded', 'false');
        o.nextElementSibling.classList.remove('grid-rows-[1fr]', 'opacity-100');
        o.nextElementSibling.classList.add('grid-rows-[0fr]', 'opacity-0');
        var oi = o.querySelector('svg'); if (oi) oi.classList.remove('rotate-45');
        if (o.parentElement) { o.parentElement.classList.remove('border-rose'); o.parentElement.classList.add('border-border'); }
      });
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.classList.toggle('grid-rows-[1fr]', !open);
      panel.classList.toggle('opacity-100', !open);
      panel.classList.toggle('grid-rows-[0fr]', open);
      panel.classList.toggle('opacity-0', open);
      if (icon) icon.classList.toggle('rotate-45', !open);
      if (card) { card.classList.toggle('border-rose', !open); card.classList.toggle('border-border', open); }
    });
  });

  // 3) Menu mobile
  var burger = document.querySelector('header button[aria-label*="menu" i]');
  var overlay = document.querySelector('header > div:last-child');
  if (burger && overlay) {
    var bars = burger.querySelectorAll('span');
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      overlay.classList.toggle('opacity-100', open);
      overlay.classList.toggle('pointer-events-auto', open);
      overlay.classList.toggle('opacity-0', !open);
      overlay.classList.toggle('pointer-events-none', !open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (bars.length === 3) {
        bars[0].classList.toggle('translate-y-[6.5px]', open);
        bars[0].classList.toggle('rotate-45', open);
        bars[1].classList.toggle('opacity-0', open);
        bars[2].classList.toggle('-translate-y-[6.5px]', open);
        bars[2].classList.toggle('-rotate-45', open);
      }
    };
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // 4) Header ao rolar + botão voltar ao topo
  var header = document.querySelector('header');
  var topBtn = document.querySelector('[aria-label="Voltar ao topo"]');
  if (topBtn && topBtn.tagName === 'BUTTON') {
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
  var onScroll = function () {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('border-border', y > 20);
      header.classList.toggle('bg-background/85', y > 20);
      header.classList.toggle('backdrop-blur-xl', y > 20);
      header.classList.toggle('border-transparent', y <= 20);
      header.classList.toggle('bg-transparent', y <= 20);
    }
    if (topBtn && topBtn.tagName === 'BUTTON') {
      var show = y > 600;
      topBtn.classList.toggle('opacity-100', show);
      topBtn.classList.toggle('opacity-0', !show);
      topBtn.classList.toggle('pointer-events-none', !show);
      topBtn.classList.toggle('translate-y-2', !show);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
