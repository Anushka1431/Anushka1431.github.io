(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- scene graph in the hero ---------- */
  // tag matches the experience filters
  var nodes = [
    { id: 'mem',  x: 64,  y: 120, label: 'Temporal consistency', tag: 'video' },
    { id: 'vid',  x: 200, y: 66,  label: 'Long video generation',  tag: 'video' },
    { id: 'kg',   x: 330, y: 132, label: 'Knowledge graphs',       tag: 'safety', end: true },
    { id: 'safe', x: 392, y: 232, label: 'Safe text-to-image',     tag: 'safety', end: true },
    { id: 'wm',   x: 250, y: 252, label: 'World models',           tag: 'worlds' },
    { id: 'ns',   x: 96,  y: 276, label: 'Neurosymbolic AI',       tag: 'worlds' },
    { id: 'sat',  x: 70,  y: 372, label: 'Satellite forecasting',  tag: 'earth' },
    { id: 'opt',  x: 268, y: 370, label: 'Supply-chain optimization', tag: 'earth' },
    { id: 'prod', x: 400, y: 336, label: 'Products',               tag: 'product', end: true }
  ];
  var edges = [
    ['mem', 'vid'], ['vid', 'kg'], ['kg', 'safe'], ['vid', 'wm'], ['mem', 'ns'], ['ns', 'wm'],
    ['wm', 'safe'], ['ns', 'sat'], ['sat', 'opt'], ['wm', 'opt'], ['wm', 'prod'], ['opt', 'prod'], ['vid', 'ns']
  ];
  var byId = {};
  nodes.forEach(function (n) { byId[n.id] = n; });

  var edgeG = document.getElementById('edges');
  var nodeG = document.getElementById('nodes');
  var frame = document.getElementById('frame');
  var edgeEls = [];

  edges.forEach(function (e) {
    var a = byId[e[0]], b = byId[e[1]];
    var l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', a.x); l.setAttribute('y1', a.y);
    l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
    l.setAttribute('class', 'edge');
    edgeG.appendChild(l);
    edgeEls.push({ el: l, a: a, b: b });
  });

  nodes.forEach(function (n) {
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'node');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', n.label + ': show related experience');
    var halo = document.createElementNS(NS, 'circle');
    halo.setAttribute('class', 'halo'); halo.setAttribute('cx', n.x); halo.setAttribute('cy', n.y); halo.setAttribute('r', 15);
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', n.x); c.setAttribute('cy', n.y); c.setAttribute('r', 5);
    var t = document.createElementNS(NS, 'text');
    t.textContent = n.label;
    t.setAttribute('y', n.y + 4.5);
    if (n.end) { t.setAttribute('x', n.x - 13); t.setAttribute('text-anchor', 'end'); }
    else { t.setAttribute('x', n.x + 13); }
    g.appendChild(halo); g.appendChild(c); g.appendChild(t);
    nodeG.appendChild(g);
    n.el = g; n.op = 1;
    g.addEventListener('click', function () { setFilter(n.tag, true); });
    g.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); setFilter(n.tag, true); }
    });
  });

  // camera frame: slides left and right; nodes outside it fade but stay
  var FW = 230, minX = 4, maxX = 460 - FW - 4;
  function paint(fx) {
    frame.setAttribute('x', fx);
    nodes.forEach(function (n) {
      var inside = n.x > fx && n.x < fx + FW;
      var target = inside ? 1 : 0.3;
      n.op += (target - n.op) * 0.12;
      n.el.style.opacity = n.op.toFixed(3);
    });
    edgeEls.forEach(function (e) {
      var o = Math.min(e.a.op, e.b.op) * 0.9 + 0.1;
      e.el.style.opacity = o.toFixed(3);
    });
  }
  if (reduce) {
    nodes.forEach(function (n) { n.op = 1; });
    paint(minX + (maxX - minX) / 2);
    nodes.forEach(function (n) { n.el.style.opacity = 1; });
    edgeEls.forEach(function (e) { e.el.style.opacity = 1; });
  } else {
    var start = null, hover = false;
    document.getElementById('graph').addEventListener('mouseenter', function () { hover = true; });
    document.getElementById('graph').addEventListener('mouseleave', function () { hover = false; });
    var fx = minX, last = 0;
    (function loop(ts) {
      if (!start) start = ts;
      var dt = ts - last; last = ts;
      if (!hover) {
        var p = (Math.sin((ts - start) / 2600 - Math.PI / 2) + 1) / 2;
        var target = minX + p * (maxX - minX);
        fx += (target - fx) * Math.min(1, dt / 120);
      }
      paint(fx);
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- experience filter ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var roles = Array.prototype.slice.call(document.querySelectorAll('.role'));

  function setFilter(tag, scroll) {
    chips.forEach(function (c) {
      var on = c.getAttribute('data-filter') === tag;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    roles.forEach(function (r) {
      var match = tag === 'all' || r.getAttribute('data-tags').split(' ').indexOf(tag) !== -1;
      r.classList.toggle('is-dim', !match);
    });
    nodes.forEach(function (n) { n.el.classList.toggle('is-on', tag !== 'all' && n.tag === tag); });
    if (scroll) {
      var target = document.getElementById('experience');
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-filter');
      setFilter(f, false);
    });
  });

  /* ---------- section links: copy permalink ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1600);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (a) {
    a.addEventListener('click', function () {
      var url = location.origin + location.pathname + a.getAttribute('href');
      if (navigator.clipboard && navigator.clipboard.writeText && location.protocol !== 'file:') {
        navigator.clipboard.writeText(url).then(function () { showToast('Link copied'); }, function () {});
      }
    });
  });

  /* ---------- nav: current section + progress ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.bar nav a:not(.pill)'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var progress = document.getElementById('progress');

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    var y = h.scrollTop + 140, current = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
