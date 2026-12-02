(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal elements as they enter the viewport
  var revealEls = document.querySelectorAll('.reveal, .app-tile');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  // Split statement into words that light up while scrolling
  var statement = document.querySelector('.statement p');
  var words = [];
  if (statement) {
    var text = statement.textContent.trim().split(/\s+/);
    statement.textContent = '';
    statement.setAttribute('aria-label', text.join(' '));
    text.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'word'; s.setAttribute('aria-hidden', 'true');
      s.textContent = w + (i < text.length - 1 ? ' ' : '');
      statement.appendChild(s); words.push(s);
    });
  }

  var nav = document.querySelector('.nav-bar');
  var hero = document.querySelector('.hero');
  var phones = document.querySelector('.phones');
  var ticking = false;

  function clamp(v) { return Math.max(0, Math.min(1, v)); }

  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    root.style.setProperty('--scroll', y);
    if (nav) nav.classList.toggle('scrolled', y > 8);
    if (reduce) return;

    if (hero) root.style.setProperty('--hero-p', clamp(y / (hero.offsetHeight * 0.8)).toFixed(3));

    if (words.length) {
      var r = statement.getBoundingClientRect();
      var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      var n = Math.round(p * words.length);
      words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
    }

    if (phones) {
      var pr = phones.getBoundingClientRect();
      var pp = clamp((vh - pr.top) / (vh * 0.9));
      var max = Math.min(phones.offsetWidth * 0.34, 300);
      phones.style.setProperty('--spread', (pp * max).toFixed(1));
      phones.style.setProperty('--rot', (pp * 8).toFixed(2));
      phones.style.setProperty('--lift', (pp * 30).toFixed(1));
    }
  }

  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  if (reduce && words.length) words.forEach(function (w) { w.classList.add('lit'); });
})();
