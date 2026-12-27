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
    linkedin: 'https://www.linkedin.com/in/cedric-pelletier-83400834a/',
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

  function initSlots() {
    $$('img[data-slot]').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { placeholder(img); return; }
      img.addEventListener('error', function () { placeholder(img); }, { once: true });
    });
    $$('video[data-slot]').forEach(function (v) {
      var s = v.querySelector('source');
      var fail = function () { placeholder(v); };
      if (s) s.addEventListener('error', fail, { once: true });
      v.addEventListener('error', fail, { once: true });
      if (v.networkState === 3) fail();
    });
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

  /* ---------- Projects filter ---------- */
  function initFilter() {
    var seg = $('.seg');
    if (!seg) return;
    var buttons = $$('button', seg);
    var items = $$('[data-kind]');
    function apply(kind) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === kind)); });
      items.forEach(function (it) {
        var k = it.getAttribute('data-kind');
        it.hidden = !(kind === 'all' || k === kind);
      });
      var live = $('#filter-count');
      if (live) live.textContent = items.filter(function (i) { return !i.hidden && i.classList.contains('pcard'); }).length + ' shown';
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-filter');
        apply(k);
        if (history.replaceState) history.replaceState(null, '', k === 'all' ? location.pathname : '#' + k);
      });
    });
    var h = location.hash.replace('#', '');
    apply(h === 'build' || h === 'research' ? h : 'all');
  }

  /* ---------- Table of contents highlight ---------- */
  function initToc() {
    var links = $$('.toc a');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove('on'); });
          map[e.target.id].classList.add('on');
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    $$('.sec[id]').forEach(function (s) { io.observe(s); });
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
    initOptionalLinks();
    initResume();
    initFilter();
    initToc();
    initReveal();
    initHeroVideo();
    initHotspots();
    initTimeline();
  });
})();
