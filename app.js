(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Optional colour preview: ?theme=dark, ?theme=navy or ?theme=forest
  try {
    var t = new URLSearchParams(location.search).get('theme');
    if (t === 'dark' || t === 'navy' || t === 'forest') root.setAttribute('data-theme', t);
  } catch (e) {}

  var hasIO = 'IntersectionObserver' in window;

  // Scroll reveals
  var reveals = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if (!hasIO || reduce) { reveals.forEach(function (el) { el.classList.add('in'); }); }
  else {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  }

  // Count-up figures
  function fmt(v, d, sep) {
    var s = v.toFixed(d);
    if (sep) { var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); }
    return s;
  }
  var counts = [].slice.call(document.querySelectorAll('[data-count]'));
  function run(el) {
    var to = parseFloat(el.getAttribute('data-count')), d = parseInt(el.getAttribute('data-dec') || '0', 10);
    var sep = el.hasAttribute('data-sep'), suf = el.getAttribute('data-suf') || '';
    if (reduce) { el.textContent = fmt(to, d, sep) + suf; return; }
    var t0 = null, dur = 1500;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e, d, sep) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!hasIO) { counts.forEach(function (el) { run(el); }); }
  else {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counts.forEach(function (el) { co.observe(el); });
  }

  // Recall meter
  var meters = [].slice.call(document.querySelectorAll('.meter'));
  if (!hasIO || reduce) { meters.forEach(function (m) { m.classList.add('go'); }); }
  else {
    var mo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('go'); mo.unobserve(e.target); } });
    }, { threshold: 0.6 });
    meters.forEach(function (m) { mo.observe(m); });
  }

  // Work index: the active project drives the fixed preview
  var projs = [].slice.call(document.querySelectorAll('.proj'));
  var figs = [].slice.call(document.querySelectorAll('.frame .info'));
  function activate(i) {
    projs.forEach(function (p, k) { p.classList.toggle('active', k === i); });
    figs.forEach(function (f, k) { f.classList.toggle('on', k === i); });
  }
  if (projs.length) {
    activate(0);
    projs.forEach(function (p, i) {
      p.addEventListener('mouseenter', function () { activate(i); });
      p.addEventListener('focusin', function () { activate(i); });
    });
    if (hasIO) {
      var po = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) activate(projs.indexOf(e.target)); });
      }, { rootMargin: '-42% 0px -48% 0px' });
      projs.forEach(function (p) { po.observe(p); });
    }
  }

  // Smooth page changes in browsers without cross-document view transitions
  if (!('CSSViewTransitionRule' in window)) {
    root.classList.add('no-vt');
    if (!reduce) {
      document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || /^(mailto|tel):/.test(href)) return;
        var u = new URL(a.href, location.href);
        if (u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
        e.preventDefault();
        document.body.classList.add('leaving');
        setTimeout(function () { location.href = a.href; }, 300);
      });
      window.addEventListener('pageshow', function (e) { if (e.persisted) document.body.classList.remove('leaving'); });
    }
  }
})();
