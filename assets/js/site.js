/* ==========================================================
   Cedric Pelletier — portfolio scripts
   1. Edit CONFIG below to change contact details everywhere.
   2. Images: drop a file at the path shown in each page's
      <img src="..."> and it appears; until then a labelled
      placeholder is shown instead.
   ========================================================== */
(function () {
  'use strict';

  var CONFIG = {
    name: 'Cedric Pelletier',
    location: 'Montréal, QC',
    email: 'cedric.pelletier@mail.mcgill.ca',
    linkedin: 'https://www.linkedin.com/in/cedricpelletier/',
    resume: 'resume.pdf',
    // Shown on the résumé page. Change it whenever you upload a new resume.pdf
    // (and ask for a fresh preview image: assets/img/resume-preview.jpg).
    resumeUpdated: 'December 2026'
  };

  var NAV = [
    ['01', 'Projects', 'projects.html', 'projects'],
    ['02', 'Internships', 'internships.html', 'internships'],
    ['03', 'Résumé', 'resume.html', 'resume'],
    ['04', 'About me', 'about.html', 'about']
  ];

  var body = document.body;
  var page = body.getAttribute('data-page') || '';
  var isHome = page === 'home';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var editMode = /[?&]edit\b/.test(location.search) || location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Header & footer ---------- */
  function buildHeader() {
    var host = $('#site-header');
    if (!host) return;
    var nav = NAV.map(function (n) {
      var cur = n[3] === page || (page === 'project' && n[3] === 'projects') ? ' aria-current="page"' : '';
      return '<li><a href="' + n[2] + '"' + cur + '><span class="n">' + n[0] + '</span>' + n[1] + '</a></li>';
    }).join('');
    var right = isHome
      ? '<span class="loc">' + CONFIG.location + '</span>'
      : '<nav class="site-nav" aria-label="Main"><ul>' + nav + '</ul></nav>';
    host.outerHTML =
      '<header class="site-header' + (isHome ? ' is-home' : '') + '"><div class="bar">' +
      '<a class="brand" href="index.html" aria-label="' + CONFIG.name + ' — home"><b>CP</b>' + CONFIG.name + '</a>' +
      right + '</div></header>';
  }

  function buildFooter() {
    var host = $('#site-footer');
    if (!host) return;
    host.outerHTML =
      '<footer class="site-footer"><div class="bar">' +
      '<span class="copy">© ' + new Date().getFullYear() + ' ' + CONFIG.name + ' · ' + CONFIG.location + '</span>' +
      '<ul>' +
      '<li><a href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a></li>' +
      '<li><a href="' + CONFIG.linkedin + '" rel="noopener" target="_blank">LinkedIn</a></li>' +
      '<li><a href="resume.html">Résumé</a></li>' +
      '</ul></div></footer>';
    // Any element marked data-email / data-linkedin gets the configured value.
    $$('[data-email]').forEach(function (a) { a.href = 'mailto:' + CONFIG.email; if (a.hasAttribute('data-show')) a.textContent = CONFIG.email; });
    $$('[data-linkedin]').forEach(function (a) { a.href = CONFIG.linkedin; });
  }

  /* ---------- Image & video slots ---------- */
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/></svg>';

  function placeholder(el) {
    var label = el.getAttribute('data-slot') || 'Image';
    var src = el.getAttribute('src') || (el.querySelector('source') || {}).src || '';
    var div = document.createElement('div');
    div.className = 'ph';
    div.setAttribute('role', 'img');
    div.setAttribute('aria-label', label + ' (image to come)');
    div.innerHTML = ICON + '<span>' + label + '</span>' +
      (editMode ? '<small>' + src.replace(/^.*\/assets\//, 'assets/') + '</small>' : '');
    el.replaceWith(div);
  }

  function initSlots(root) {
    $$('img[data-slot]', root).forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { placeholder(img); return; }
      img.addEventListener('error', function () { placeholder(img); }, { once: true });
    });
    $$('video[data-slot]', root).forEach(function (v) {
      var s = v.querySelector('source');
      var tries = 0;
      var fail = function () {
        // One quiet retry with a fresh URL (a stale cached miss or a slow first load should not leave a placeholder).
        if (tries++ < 1 && s && s.getAttribute('src')) {
          var u = s.getAttribute('src').split('?')[0] + '?r=' + Date.now();
          s.setAttribute('src', u); v.load(); return;
        }
        placeholder(v);
      };
      if (s) s.addEventListener('error', fail);
      v.addEventListener('error', fail);
      if (v.networkState === 3) fail();
    });
    if (root) return;
    // Drawing index: <div class="dwg-grid" data-prefix="assets/img/drone-dwg-" data-count="21" data-ext="png">
    $$('.dwg-grid').forEach(function (g) {
      var n = parseInt(g.getAttribute('data-count'), 10) || 0;
      var prefix = g.getAttribute('data-prefix');
      var ext = g.getAttribute('data-ext') || 'png';
      var out = '';
      for (var i = 1; i <= n; i++) {
        var id = (i < 10 ? '0' : '') + i;
        out += '<figure class="slot"><div class="frame"><img data-slot="Drawing ' + id + '" src="' + prefix + id + '.' + ext +
          '" alt="Engineering drawing ' + id + ' of ' + n + '" loading="lazy"></div><figcaption>DWG-' + id + '</figcaption></figure>';
      }
      g.innerHTML = out;
    });
    $$('.dwg-grid img[data-slot]').forEach(function (img) {
      img.addEventListener('error', function () { placeholder(img); }, { once: true });
    });
  }

  /* ---------- Optional files: hide links whose file isn't there yet ---------- */
  function initOptionalLinks() {
    $$('a[data-optional]').forEach(function (a) {
      fetch(a.getAttribute('href'), { method: 'HEAD' }).then(function (r) {
        if (!r.ok) a.hidden = true;
      }).catch(function () { /* offline or file:// — leave visible */ });
    });
  }

  /* ---------- Résumé page ---------- */
  function initResume() {
    var out = $('[data-resume-updated]');
    if (out) out.textContent = CONFIG.resumeUpdated;
    var stage = $('#resume-stage');
    if (!stage && !$('[data-needs-resume]')) return;
    fetch(CONFIG.resume, { method: 'HEAD' }).then(function (r) {
      if (!r.ok) throw new Error('missing');
    }).catch(function () {
      $$('[data-needs-resume]').forEach(function (el) { el.hidden = true; });
      var fb = $('#resume-missing');
      if (fb) fb.hidden = false;
    });
  }

  /* ---------- Editable text: content/*.md ----------
     A page spot like <div data-md="content/about.md" data-part="story">
     shows the text under "## story" in that file. See EDITING.md. */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function safeUrl(u) { u = u.trim(); return /^(https?:\/\/|mailto:|#|[\w.\-\/%]+$)/i.test(u) ? u : '#'; }
  function inline(t) {
    t = esc(t);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, a, u) {
      var ext = /^https?:/i.test(u);
      return '<a href="' + safeUrl(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + a + '</a>';
    });
    return t;
  }
  function mdMedia(cap, src, one) {
    // Several pictures in one tile: "a.jpg | b.jpg | c.jpg" cycles through them, "a.jpg + b.jpg" shows two side by side.
    var multi = /\s\|\s/.test(src) ? 'cycle' : (/\s\+\s/.test(src) ? 'pair' : '');
    if (multi) {
      var list = src.split(multi === 'cycle' ? /\s\|\s/ : /\s\+\s/).map(function (x) { return x.trim(); }).filter(Boolean);
      var lab = esc(cap || 'Image');
      var imgs = list.map(function (u, i) {
        return '<img data-slot="' + lab + '" src="' + safeUrl(u) + '" alt="' + esc(cap) + (multi === 'cycle' ? ' ' + (i + 1) : '') + '" loading="' + (i ? 'lazy' : 'eager') + '"' + (multi === 'cycle' && !i ? ' class="on"' : '') + '>';
      }).join('');
      return '<figure class="slot ' + multi + (multi === 'pair' ? ' span2' : '') + '"><div class="frame">' + imgs + '</div>' + (cap ? '<figcaption>' + inline(cap) + '</figcaption>' : '') + '</figure>';
    }
    // "clip.mp4#replay=2" plays silently on its own, all the way through, and restarts 2 seconds after it ends.
    var loopAt = (src.match(/#replay=(\d+(?:\.\d+)?)$/) || [])[1];
    if (loopAt) src = src.replace(/#replay=[\d.]+$/, '');
    var vid = /\.(mp4|webm|mov)$/i.test(src), label = esc(cap || (vid ? 'Video' : 'Image'));
    var inner = vid && loopAt
      ? '<video autoplay muted playsinline preload="auto" data-replay-after="' + loopAt + '" data-slot="' + label + '"><source src="' + safeUrl(src) + '" type="video/mp4"></video>'
      : vid
      ? '<video controls playsinline preload="metadata" data-slot="' + label + '"><source src="' + safeUrl(src) + '" type="video/mp4"></video>'
      : '<img data-slot="' + label + '" src="' + safeUrl(src) + '" alt="' + esc(cap) + '" loading="lazy">';
    return '<figure class="slot' + (one ? ' one' : '') + '"><div class="frame">' + inner + '</div>' + (cap ? '<figcaption>' + inline(cap) + '</figcaption>' : '') + '</figure>';
  }
  function mdParts(text) {
    var map = {}, cur = null, fence = false;
    text.replace(/\r/g, '').split('\n').forEach(function (l) {
      if (/^```/.test(l)) fence = !fence;
      var m = !fence && l.match(/^##\s+([\w-]+)\s*$/);
      if (m) { cur = m[1]; map[cur] = []; return; }
      if (cur === null || (!fence && /^\s*\/\//.test(l))) return;
      map[cur].push(l);
    });
    Object.keys(map).forEach(function (k) { map[k] = map[k].join('\n').trim(); });
    return map;
  }
  function mdRender(text) {
    var code = [];
    text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, function (m, c) { code.push(c.replace(/\n$/, '')); return '\n\n\u0001' + (code.length - 1) + '\u0001\n\n'; });
    return text.split(/\n\s*\n/).map(function (b) {
      b = b.trim(); if (!b) return '';
      var k = b.match(/^\u0001(\d+)\u0001$/);
      if (k) return '<div class="eq">' + esc(code[+k[1]]).replace(/\n/g, '<br>') + '</div>';
      var L = b.split('\n');
      if (L.every(function (l) { return /^!\[[^\]]*\]\([^)]+\)\s*$/.test(l); })) {
        var f = L.map(function (l) { var m = l.match(/^!\[([^\]]*)\]\(([^)]+)\)/); return mdMedia(m[1], m[2], L.length === 1); }).join('');
        return L.length > 1 ? '<div class="gallery">' + f + '</div>' : f;
      }
      if (L.every(function (l) { return /^\s*[-*]\s+/.test(l); })) return '<ul>' + L.map(function (l) { return '<li>' + inline(l.replace(/^\s*[-*]\s+/, '')) + '</li>'; }).join('') + '</ul>';
      if (L.every(function (l) { return /^\s*\d+[.)]\s+/.test(l); })) return '<ol>' + L.map(function (l) { return '<li>' + inline(l.replace(/^\s*\d+[.)]\s+/, '')) + '</li>'; }).join('') + '</ol>';
      if (/^###\s+/.test(b)) { var h = L.shift().replace(/^###\s+/, ''); return '<h3>' + inline(h) + '</h3>' + (L.length ? mdRender(L.join('\n')) : ''); }
      return '<p>' + inline(L.join(' ')) + '</p>';
    }).join('');
  }
  function initContent() {
    var cache = {};
    $$('[data-md]').forEach(function (h) {
      var url = h.getAttribute('data-md'), part = h.getAttribute('data-part'), optional = h.hasAttribute('data-hide-empty');
      var todo = h.querySelector('.todo');
      if (todo && !todo.querySelector('.where')) todo.insertAdjacentHTML('beforeend', '<span class="where">Write it in <code>' + url + '</code> under <code>## ' + part + '</code></span>');
      cache[url] = cache[url] || fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(mdParts);
      cache[url].then(function (map) {
        var t = map[part] || '';
        if (!t) return;
        h.innerHTML = h.hasAttribute('data-inline') ? inline(t.replace(/\n+/g, ' ')) : mdRender(t);
        h.hidden = false; h.classList.add('md-on');
        initSlots(h);
        initCycle(h);
        initLoopClips(h);
      }).catch(function () { /* file missing or opened from disk: keep the built-in fallback */ });
    });
  }

  /* ---------- Picture tiles that cycle through several photos ---------- */
  /* Short silent clips: play through, wait N seconds after the end, then play again. They pause while off-screen. */
  function initLoopClips(root) {
    $$('video[data-replay-after]', root).forEach(function (v) {
      if (v.__loopInit) return; v.__loopInit = true;
      var wait = parseFloat(v.getAttribute('data-replay-after'));
      if (isNaN(wait)) wait = 2;
      var timer = null, visible = true;
      v.muted = true;
      var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      v.addEventListener('ended', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { v.currentTime = 0; if (visible) play(); }, wait * 1000);
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            visible = e.isIntersecting;
            if (visible) { if (!v.ended && !timer) play(); else if (v.ended && !timer) { v.currentTime = 0; play(); } }
            else v.pause();
          });
        }, { threshold: 0.25 }).observe(v);
      }
    });
  }
  function initCycle(root) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('.slot.cycle', root).forEach(function (fig) {
      var imgs = $$('img', fig); if (imgs.length < 2 || fig._cycling) return;
      fig._cycling = true;
      var i = 0, timer = null, paused = false;
      function step() {
        if (paused || reduce) return;
        imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on');
      }
      function start() { if (!timer) timer = setInterval(step, 3800); }
      function stop() { clearInterval(timer); timer = null; }
      fig.addEventListener('mouseenter', function () { paused = true; });
      fig.addEventListener('mouseleave', function () { paused = false; });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? start() : stop(); }); }, { threshold: 0.25 }).observe(fig);
      } else start();
    });
  }

  /* ---------- Image zoom ---------- */
  function initLightbox() {
    var lb, img, cap, list = [], idx = 0, opener = null;
    function build() {
      lb = document.createElement('div');
      lb.className = 'lb'; lb.hidden = true;
      lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image viewer');
      lb.innerHTML = '<figure><img alt=""></figure><div class="cap"><span></span><div class="nav"><button type="button" data-d="-1" aria-label="Previous image">←</button><button type="button" data-d="1" aria-label="Next image">→</button><button type="button" data-x aria-label="Close">Close</button></div></div>';
      document.body.appendChild(lb);
      img = $('img', lb); cap = $('.cap span', lb);
      lb.addEventListener('click', function (e) {
        if (e.target.closest('[data-x]') || e.target === lb || e.target.tagName === 'FIGURE') close();
        var d = e.target.closest('[data-d]'); if (d) step(parseInt(d.getAttribute('data-d'), 10));
      });
    }
    function label(el) {
      var f = el.closest('figure'); var c = f && f.querySelector('figcaption');
      return (c && c.textContent.trim()) || el.alt || '';
    }
    function show() { var el = list[idx]; img.src = el.currentSrc || el.src; img.alt = el.alt || ''; cap.textContent = label(el) + (list.length > 1 ? '   ' + (idx + 1) + ' / ' + list.length : ''); }
    function step(d) { idx = (idx + d + list.length) % list.length; show(); }
    function open(el) {
      if (!lb) build();
      list = $$('.slot img, img.zoomable').filter(function (i) { return i.complete && i.naturalWidth > 0; });
      idx = Math.max(0, list.indexOf(el)); opener = el; show();
      lb.hidden = false; document.body.style.overflow = 'hidden'; $('[data-x]', lb).focus();
    }
    function close() { lb.hidden = true; document.body.style.overflow = ''; if (opener && opener.focus) opener.focus(); }
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t.tagName === 'IMG' && (t.closest('.slot') || t.classList.contains('zoomable')) && t.naturalWidth > 0 && !t.closest('a')) { open(t); }
    });
    document.addEventListener('keydown', function (e) {
      if (!lb || lb.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
    });
  }

  /* ---------- Projects: click a card for a short pop-up ---------- */
  function initProjects() {
    var cards = $$('.pcard2');
    if (!cards.length) return;
    var text = null;
    var load = fetch('content/projects.md', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(mdParts).then(function (m) { text = m; }, function () { text = {}; });
    var pm = document.createElement('div');
    pm.className = 'pm'; pm.hidden = true;
    pm.setAttribute('role', 'dialog'); pm.setAttribute('aria-modal', 'true'); pm.setAttribute('aria-labelledby', 'pm-title');
    pm.innerHTML = '<div class="pm-panel"><button type="button" class="pm-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="pm-scroll"><div class="pm-media"></div><div class="pm-body"><p class="pm-date"></p><h2 id="pm-title"></h2><div class="pm-text prose md"></div>' +
      '<p class="pm-more"><a class="btn btn-line" href="#">Full write-up →</a></p></div></div></div>';
    document.body.appendChild(pm);
    var panel = $('.pm-panel', pm), media = $('.pm-media', pm), date = $('.pm-date', pm), title = $('#pm-title', pm), body = $('.pm-text', pm), more = $('.pm-more a', pm);
    var opener = null;
    function open(card) {
      opener = card;
      var slug = card.getAttribute('data-project'), img = card.getAttribute('data-img');
      title.textContent = $('.pc-title', card).textContent;
      date.textContent = $('.pc-date', card).textContent;
      more.href = card.getAttribute('data-page');
      media.innerHTML = '<img src="' + img + '" alt="">';
      media.hidden = false;
      $('img', media).addEventListener('error', function () { media.hidden = true; }, { once: true });
      body.innerHTML = '';
      pm.hidden = false; document.body.style.overflow = 'hidden';
      $('.pm-scroll', pm).scrollTop = 0;
      $('.pm-x', pm).focus();
      load.then(function () {
        var t = (text && text[slug]) || '';
        body.innerHTML = t ? mdRender(t) : '<p>Short description to come. The full write-up has the details.</p>';
      });
    }
    function close() { pm.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); }
    cards.forEach(function (c) { c.addEventListener('click', function () { open(c); }); });
    pm.addEventListener('click', function (e) { if (e.target === pm || e.target.closest('.pm-x')) close(); });
    document.addEventListener('keydown', function (e) {
      if (pm.hidden) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = $$('a[href],button', panel).filter(function (x) { return !x.hidden && x.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Why the stand wiggles: a small resonance demo ---------- */
  function initTower() {
    var root = $('#tower');
    if (!root) return;
    var rpm = $('#t-rpm'), k = $('#t-k');
    var col = $('#t-col'), prop = $('#t-prop'), arrow = $('#t-arrow'), dot = $('#t-dot');
    var oR = $('#t-orpm'), oK = $('#t-ok'), rF1 = $('#t-f1'), rFp = $('#t-fp'), rSw = $('#t-sway'), vd = $('#t-verdict');
    var ZETA = 0.04, F1_BASE = 25, REF = 1 / (2 * ZETA);        // reference: today's setup at resonance
    var BASE_Y = 300, H = 240, X0 = 130, N = 24, TIME = 0.1;      // slow motion: ÷10
    var curve = $('#t-curve');
    function M(r) { return 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * ZETA * r, 2)); }
    // resonance curve
    (function () {
      var d = '';
      for (var i = 0; i <= 120; i++) { var r = i / 120 * 2.4; var m = Math.min(M(r), 12.5);
        d += (i ? 'L' : 'M') + (12 + r / 2.4 * 276).toFixed(1) + ' ' + (104 - m / 12.5 * 92).toFixed(1); }
      curve.setAttribute('d', d);
    })();
    var st = { r: 1, sway: 1, A: 30 };
    function update() {
      var kv = parseFloat(k.value), rv = parseFloat(rpm.value);
      var f1 = F1_BASE * Math.sqrt(kv), fp = rv / 60, r = fp / f1;
      var sway = (1 / kv) * M(r) / REF;
      st.r = r; st.sway = sway; st.A = Math.min(34 * sway, 52); st.w = 2 * Math.PI * fp * TIME;
      oR.textContent = Math.round(rv) + ' RPM'; oK.textContent = kv.toFixed(1) + '×';
      rF1.textContent = f1.toFixed(0) + ' Hz'; rFp.textContent = fp.toFixed(0) + ' Hz'; rSw.textContent = sway < 0.1 ? '<0.1×' : sway.toFixed(1) + '×';
      dot.setAttribute('cx', (12 + Math.min(r, 2.4) / 2.4 * 276).toFixed(1));
      dot.setAttribute('cy', (104 - Math.min(M(r), 12.5) / 12.5 * 92).toFixed(1));
      var msg;
      if (r > 0.82 && r < 1.22) msg = '<b>Resonance.</b> The propeller pushes at almost the same rate the column likes to swing, so every push adds to the swing.';
      else if (r <= 0.82) msg = 'The propeller pushes <b>slower</b> than the column’s natural swing. The column just bends a little and follows the push.';
      else msg = 'The propeller pushes <b>faster</b> than the column’s natural swing, so the pushes partly cancel. Spinning up to this speed still passes through resonance.';
      if (kv > 1.5) msg += ' A stiffer base raises the natural frequency and cuts the bend under load.';
      vd.innerHTML = msg;
      if (reduce) draw(0, 1);
    }
    function draw(t, ph) {
      var xt = st.A * Math.sin(st.w * t) * ph, d = '', i;
      for (i = 0; i <= N; i++) { var h = i / N; var x = X0 + xt * h * h * (3 - h) / 2; var y = BASE_Y - h * H; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
      col.setAttribute('d', d);
      var tx = X0 + xt, ty = BASE_Y - H;
      prop.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + ty + ') scale(' + Math.cos(t * 9).toFixed(3) + ' 1)');
      arrow.setAttribute('transform', 'translate(' + tx.toFixed(1) + ' ' + ty + ')');
    }
    var t0 = null;
    function loop(ts) { if (t0 === null) t0 = ts; draw((ts - t0) / 1000, 1); requestAnimationFrame(loop); }
    rpm.addEventListener('input', update); k.addEventListener('input', update);
    update();
    if (reduce) { st.w = 1; draw(Math.PI / 2, 1); } else { requestAnimationFrame(loop); }
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Home background video ---------- */
  /* ---------- Title page: scrolling brings the buttons to the middle ---------- */
  function initStageScroll() {
    var nav = $('.stage-nav'); var st = $('.stage');
    if (!nav || !st) return;
    var on = false, lock = 0, y0 = null;
    function lift() {
      var r = nav.getBoundingClientRect(), vh = window.innerHeight;
      // target: the nav's centre sits at 60% of the screen height
      var cur = r.top + r.height / 2 - (on ? (parseFloat(st.style.getPropertyValue('--lift')) || 0) : 0);
      st.style.setProperty('--lift', Math.round(vh * 0.6 - cur) + 'px');
    }
    function set(v) {
      if (v === on || Date.now() < lock) return;
      lock = Date.now() + 500;
      if (v) lift();
      on = v; st.classList.toggle('engaged', v);
    }
    window.addEventListener('wheel', function (e) { if (Math.abs(e.deltaY) > 2) set(e.deltaY > 0); }, { passive: true });
    window.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (y0 === null) return;
      var d = y0 - e.touches[0].clientY;
      if (Math.abs(d) > 14) { set(d > 0); y0 = e.touches[0].clientY; }
    }, { passive: true });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'End') set(true);
      else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'Home') set(false);
    });
    window.addEventListener('resize', function () { if (on) { on = false; st.classList.remove('engaged'); } });
  }

  function initHeroVideo() {
    var v = $('.stage-media');
    if (!v) return;
    var show = function () { v.classList.add('ready'); };
    if (reduce) { v.removeAttribute('autoplay'); try { v.pause(); } catch (e) {} v.setAttribute('preload', 'metadata'); }
    v.addEventListener('loadeddata', show, { once: true });
    v.addEventListener('error', function () { v.style.display = 'none'; }, true);
    if (v.readyState >= 2) show();
  }

  /* ---------- Interactive mold picture ---------- */
  function initHotspots() {
    var root = $('.mold');
    if (!root) return;
    var spots = $$('.hot', root);
    var feats = $$('.feat', root);
    var idle = $('.mold-idle', root);
    var panel = $('.mold-panel', root);
    var current = null;
    function select(id, focusPanel) {
      current = id;
      spots.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-feat') === id)); });
      feats.forEach(function (f) { f.hidden = f.id !== 'feat-' + id; });
      if (idle) idle.hidden = !!id;
      panel.classList.toggle('open', !!id);
      if (id && focusPanel && window.innerWidth < 900) {
        panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
      }
    }
    $$('[data-feat]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-feat');
        select(current === id && b.classList.contains('hot') ? null : id, true);
      });
    });
    $$('[data-close]', root).forEach(function (b) { b.addEventListener('click', function () { select(null); }); });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && current) { select(null); } });
    select(null);
  }

  /* ---------- Experience timeline ---------- */
  function initTimeline() {
    var board = $('.xp');
    if (!board) return;
    var START = { y: parseInt(board.getAttribute('data-start-year'), 10) || 2022 };
    var SPAN = parseInt(board.getAttribute('data-months'), 10) || 84;
    var now = new Date();
    var nowM = (now.getFullYear() - START.y) * 12 + now.getMonth() + now.getDate() / 31;
    // Bars that run "to today" end at the current month; the marker sits on it.
    $$('[data-to-now]', board).forEach(function (el) { el.style.setProperty('--e', Math.min(SPAN, Math.ceil(nowM)).toString()); });
    var mark = $('.xp-now', board);
    if (mark) {
      if (nowM < 0 || nowM > SPAN) { mark.hidden = true; }
      else { mark.style.left = 'calc(var(--gutter) + (100% - var(--gutter)) * ' + (nowM / SPAN).toFixed(4) + ')'; }
    }
    var bars = $$('.xbar', board);
    var cards = $$('.xcard');
    function show(id) {
      bars.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-xp') === id)); });
      cards.forEach(function (c) { c.hidden = c.id !== 'xp-' + id; });
    }
    bars.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-xp')); }); });
    show('mad');
  }

  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    buildHeader();
    buildFooter();
    initSlots();
    initContent();
    initOptionalLinks();
    initResume();
    initLightbox();
    initProjects();
    initTower();
    initReveal();
    initHeroVideo();
    initStageScroll();
    initHotspots();
    initTimeline();
  });
})();
