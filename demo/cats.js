// Browse plugins by category: pick one or more tiles, step with the arrows (wrapping), selection kept in ?cat=.
(function () {
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]');
    if (!c) return;
    var x = document.createElement('textarea');
    x.value = c.getAttribute('data-copy');
    document.body.appendChild(x);
    x.select();
    document.execCommand('copy');
    x.remove();
    c.textContent = 'Copied';
  });
  var bar = document.querySelector('.cat-bar');
  var md = document.querySelector('.sl-markdown-content');
  var items = [], groups = [];
  function add(el, cats) { items.push({ el: el, cats: cats }); }
  if (bar) {
    [].forEach.call(document.querySelectorAll('.plugin-group[data-cat]'), function (g) {
      var els = [].slice.call(g.querySelectorAll('.plugin-card'));
      els.forEach(function (c) { add(c, (c.getAttribute('data-cats') || '').split(' ')); });
      groups.push({ els: [g], rows: els });
    });
  } else if (md && /plugins\/by-category/.test(location.pathname)) {
    var tables = [].slice.call(md.querySelectorAll('table'));
    var summary = tables.shift();
    var names = {};
    [].forEach.call(summary.querySelectorAll('tbody tr'), function (r) {
      var a = r.querySelector('a');
      names[a.textContent.trim()] = a.getAttribute('href').replace(/^.*#/, '');
    });
    var heads = [].slice.call(md.querySelectorAll('h2')).filter(function (h) { return names[h.textContent.trim()]; });
    bar = document.createElement('nav');
    bar.className = 'cat-bar not-content';
    function tag(n) { return names[n] || n.toLowerCase().replace(/[^a-z]+/g, '-'); }
    var all = Object.keys(names);
    tables.forEach(function (t) {
      [].forEach.call(t.querySelectorAll('tbody tr'), function (r) {
        r.cells[2].textContent.split(',').forEach(function (x) { x = x.trim(); if (x && all.indexOf(x) < 0) all.push(x); });
      });
    });
    all.forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-pick', tag(n));
      b.textContent = n;
      bar.appendChild(b);
    });
    heads.forEach(function (h) {
      var main = tag(h.textContent.trim()), wrap = h.closest('.sl-heading-wrapper') || h, el = wrap, els = [wrap], table = null;
      while ((el = el.nextElementSibling) && !table) { els.push(el); if (el.tagName === 'TABLE') table = el; }
      var rows = [].slice.call(table.querySelectorAll('tbody tr'));
      rows.forEach(function (r) {
        var cats = [main];
        r.cells[2].textContent.split(',').forEach(function (x) { if (x.trim()) cats.push(tag(x.trim())); });
        add(r, cats);
      });
      groups.push({ els: els, rows: rows });
    });
    summary.parentNode.insertBefore(bar, summary);
    summary.style.display = 'none';
  } else return;
  var prev = document.createElement('button'), next = document.createElement('button');
  prev.type = next.type = 'button';
  prev.textContent = '\u2039'; next.textContent = '\u203a';
  prev.setAttribute('aria-label', 'Previous category'); next.setAttribute('aria-label', 'Next category');
  bar.insertBefore(prev, bar.firstChild); bar.appendChild(next);
  var css = document.createElement('style');
  css.textContent = '.cat-bar{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0;align-items:stretch}.cat-bar button{font:inherit;text-align:left;padding:8px 14px;border:1px solid #2a6b75;background:transparent;color:inherit;cursor:pointer}.cat-bar button.on{background:#22e3f5;color:#04121a}.cat-bar span{font-size:13px;opacity:.75}';
  document.head.appendChild(css);
  var ids = [].map.call(bar.querySelectorAll('[data-pick]'), function (b) { return b.getAttribute('data-pick'); });
  var m = /[?&]cat=([a-z,-]+)/.exec(location.search);
  var picked = m ? m[1].split(',').filter(function (c) { return ids.indexOf(c) >= 0; }) : [];
  var search = document.querySelector('.hub-search');
  if (!search) {
    search = document.createElement('input');
    search.type = 'search';
    search.placeholder = 'Search';
    search.className = 'hub-search';
    bar.parentNode.insertBefore(search, bar);
  }
  search.oninput = function () { show(); };
  function show() {
    var q = search.value.trim().toLowerCase();
    items.forEach(function (it) {
      var on = (!picked.length || it.cats.some(function (c) { return picked.indexOf(c) >= 0; })) && (!q || it.el.textContent.toLowerCase().indexOf(q) >= 0);
      it.el.style.display = on ? '' : 'none';
    });
    groups.forEach(function (g) {
      var any = g.rows.some(function (r) { return r.style.display !== 'none'; });
      g.els.forEach(function (e) { e.style.display = any ? '' : 'none'; });
    });
    [].forEach.call(bar.querySelectorAll('[data-pick]'), function (b) {
      var on = picked.indexOf(b.getAttribute('data-pick')) >= 0;
      b.className = on ? 'on' : '';
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    history.replaceState(null, '', location.pathname + (picked.length ? '?cat=' + picked.join(',') : '') + location.hash);
  }
  function step(d) {
    var i = picked.length ? ids.indexOf(picked[picked.length - 1]) : (d > 0 ? -1 : 0);
    picked = [ids[(i + d + ids.length) % ids.length]];
    show();
  }
  prev.onclick = function () { step(-1); };
  next.onclick = function () { step(1); };
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pick]');
    if (!b) return;
    var c = b.getAttribute('data-pick'), k = picked.indexOf(c);
    if (k >= 0) picked.splice(k, 1); else picked.push(c);
    show();
  });
  document.addEventListener('keydown', function (e) {
    if (e.target === search) return;
    if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });
  show();
})();
