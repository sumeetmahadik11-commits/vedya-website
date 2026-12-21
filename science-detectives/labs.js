/* VEDYA Science Detectives - virtual labs engine
   window.SDLabs = { mount(el, lab, ctx) -> { destroy() } }
   Lab types: bench, particles, moon3d, circuit, model.
   Plain browser JavaScript, no build step. Class prefix "l-". */
(function () {
  'use strict';

  var UID = 0;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

  /* ------------------------------------------------------------------ */
  /* small helpers                                                       */
  /* ------------------------------------------------------------------ */
  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function str(v) { return v == null ? '' : String(v); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function clamp01(v) { v = +v; return isFinite(v) ? clamp(v, 0, 1) : 0; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function gauss() {
    var u = 0; while (!u) u = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
  }
  function col(c, fb) {
    if (typeof c === 'string') {
      var t = c.trim();
      if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)) return t;
    }
    return fb;
  }
  function hexRgb(c) {
    c = col(c, '#000000').slice(1);
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var n = parseInt(c, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbStr(a) { return 'rgb(' + Math.round(a[0]) + ',' + Math.round(a[1]) + ',' + Math.round(a[2]) + ')'; }
  function rgbaStr(a, al) { return 'rgba(' + Math.round(a[0]) + ',' + Math.round(a[1]) + ',' + Math.round(a[2]) + ',' + al + ')'; }
  function mixRgb(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function shade(hex, t) { /* t>0 lighter (towards white), t<0 darker */
    var a = hexRgb(hex);
    return rgbStr(t >= 0 ? mixRgb(a, [255, 255, 255], t) : mixRgb(a, [0, 0, 0], -t));
  }
  function fmtTemp(t) {
    var n = Math.round(t);
    return (n < 0 ? '\u2212' + Math.abs(n) : String(n)) + ' \u00B0C';
  }

  /* DOM builder: strings become text nodes (never HTML) */
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    if (kids != null) add(e, kids);
    return e;
  }
  function add(e, kids) {
    if (!Array.isArray(kids)) kids = [kids];
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (c == null || c === false) continue;
      e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    }
    return e;
  }
  function s(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    if (attrs) for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
      if (attrs[k] == null) continue;
      if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  /* Static, trusted SVG markup only (icons). Never pass data here. */
  function icon(markup, cls) {
    var span = document.createElement('span');
    span.className = 'l-ic' + (cls ? ' ' + cls : '');
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + markup + '</svg>';
    return span;
  }
  var IC = {
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    note: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>',
    warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    play: '<path d="M7 4v16l13-8z" fill="currentColor"/>',
    pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z" fill="currentColor"/>',
    redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    cube: '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v7c0 4.4-2.9 8-7 8-2.6 0-4.2-1.3-5.6-3.4L2.6 14.8a1.5 1.5 0 0 1 2.5-1.7L8 16"/>'
  };

  /* lifecycle: every listener, timer, frame and observer goes through this */
  function Life() {
    var fns = [];
    var L = {
      dead: false,
      on: function (t, ev, fn, opt) {
        t.addEventListener(ev, fn, opt);
        fns.push(function () { t.removeEventListener(ev, fn, opt); });
      },
      timeout: function (fn, ms) {
        var id = setTimeout(function () { if (!L.dead) fn(); }, ms);
        fns.push(function () { clearTimeout(id); });
        return id;
      },
      loop: function (fn) {
        var id = 0, last = 0;
        function f(t) {
          if (L.dead) return;
          var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
          last = t;
          try { fn(dt, t / 1000); } catch (e) { if (window.console) console.error(e); }
          id = requestAnimationFrame(f);
        }
        id = requestAnimationFrame(f);
        fns.push(function () { cancelAnimationFrame(id); });
      },
      observe: function (elm, fn) {
        if (typeof ResizeObserver === 'undefined') {
          L.on(window, 'resize', fn);
          return;
        }
        var ro = new ResizeObserver(function () { if (!L.dead) fn(); });
        ro.observe(elm);
        fns.push(function () { ro.disconnect(); });
      },
      add: function (fn) { fns.push(fn); },
      destroy: function () {
        if (L.dead) return;
        L.dead = true;
        for (var i = fns.length - 1; i >= 0; i--) { try { fns[i](); } catch (e) { /* ignore */ } }
        fns = [];
      }
    };
    return L;
  }

  /* ------------------------------------------------------------------ */
  /* shared lab shell: title, aim, main area, side panel, log, result    */
  /* ------------------------------------------------------------------ */
  function Shell(el, lab, ctx, life, type) {
    var rm = reducedMotion();
    var doneCalled = false;
    el.innerHTML = '';
    var root = h('div', { class: 'l-lab l-type-' + type + (rm ? ' l-rm' : '') });
    var head = h('div', { class: 'l-head' }, [
      h('div', { class: 'l-kicker' }, [icon(IC.flask), 'Detective lab']),
      h('h3', { class: 'l-title', text: str(lab.title) || 'Virtual lab' }),
      lab.aim ? h('p', { class: 'l-aim' }, [h('b', { text: 'Aim: ' }), str(lab.aim)]) : null
    ]);
    var top = h('div', { class: 'l-top' });
    var main = h('div', { class: 'l-main' });
    var side = h('div', { class: 'l-side' });
    var grid = h('div', { class: 'l-grid' }, [main, side]);

    var obsCount = h('span', { class: 'l-count', text: '0' });
    var obsList = h('ol', { class: 'l-obslist', 'aria-live': 'polite' });
    var obsEmpty = h('p', { class: 'l-empty', text: 'Your observations will appear here as you work.' });
    var obsCard = h('section', { class: 'l-card l-obs', 'aria-label': 'Observations' }, [
      h('div', { class: 'l-cardh' }, [icon(IC.note), h('span', { text: 'Observations' }), obsCount]),
      obsEmpty, obsList
    ]);

    var resText = h('p', { class: 'l-restext' });
    var result = h('section', { class: 'l-result', 'aria-live': 'polite', hidden: true }, [
      h('div', { class: 'l-resh' }, [icon(IC.check), h('span', { text: 'Conclusion' })]),
      resText
    ]);

    add(root, [head, top, grid, result]);
    el.appendChild(root);

    var n = 0, lastText = '';
    var api = {
      rm: rm, root: root, top: top, main: main, side: side, obsCard: obsCard,
      sfx: function (name) {
        try { if (ctx && ctx.sfx && typeof ctx.sfx[name] === 'function') ctx.sfx[name](); } catch (e) { /* ignore */ }
      },
      addObs: function (text, allowRepeat) {
        text = str(text).trim();
        if (!text) return;
        if (!allowRepeat && text === lastText) return;
        lastText = text;
        n++;
        obsEmpty.hidden = true;
        var li = h('li', { class: 'l-obsitem' + (rm ? '' : ' l-in') }, [h('span', { class: 'l-num', text: String(n) }), h('span', { text: text })]);
        obsList.appendChild(li);
        obsCount.textContent = String(n);
        obsList.scrollTop = obsList.scrollHeight;
      },
      clearObs: function () {
        obsList.textContent = '';
        n = 0; lastText = '';
        obsCount.textContent = '0';
        obsEmpty.hidden = false;
      },
      finish: function () {
        resText.textContent = str(lab.result) || 'Well done, detective. You finished the lab.';
        var wasHidden = result.hidden;
        result.hidden = false;
        if (wasHidden) {
          result.classList.remove('l-pop');
          void result.offsetWidth;
          if (!rm) result.classList.add('l-pop');
          api.sfx('win');
          try { result.scrollIntoView({ block: 'nearest', behavior: rm ? 'auto' : 'smooth' }); } catch (e) { /* ignore */ }
        }
        if (!doneCalled) {
          doneCalled = true;
          try { if (ctx && typeof ctx.onDone === 'function') ctx.onDone(); } catch (e) { if (window.console) console.error(e); }
        }
      },
      unfinish: function () { result.hidden = true; },
      finished: function () { return !result.hidden; }
    };
    life.add(function () { el.innerHTML = ''; });
    return api;
  }

  /* tick-able checklist */
  function Checklist(tasks, life, sh, title, onChange) {
    tasks = (Array.isArray(tasks) ? tasks : []).map(str).filter(function (t) { return t.trim(); });
    if (!tasks.length) tasks = ['Explore the lab and note what you see'];
    var state = tasks.map(function () { return false; });
    var prog = h('span', { class: 'l-count', text: '0 / ' + tasks.length });
    var bar = h('i');
    var list = h('div', { class: 'l-tasks' });
    var card = h('section', { class: 'l-card l-check', 'aria-label': title }, [
      h('div', { class: 'l-cardh' }, [icon(IC.list), h('span', { text: title }), prog]),
      h('div', { class: 'l-prog' }, bar),
      list
    ]);
    var btns = tasks.map(function (t, i) {
      var b = h('button', { type: 'button', class: 'l-task', role: 'checkbox', 'aria-checked': 'false' }, [
        h('span', { class: 'l-box' }, icon(IC.check)),
        h('span', { class: 'l-tasktext', text: t })
      ]);
      life.on(b, 'click', function () {
        state[i] = !state[i];
        b.setAttribute('aria-checked', state[i] ? 'true' : 'false');
        b.classList.toggle('is-done', state[i]);
        var d = state.filter(Boolean).length;
        prog.textContent = d + ' / ' + tasks.length;
        bar.style.width = (d / tasks.length * 100) + '%';
        sh.sfx(state[i] ? 'tick' : 'click');
        if (onChange) onChange(d, tasks.length, i, state[i], t);
      });
      list.appendChild(b);
      return b;
    });
    return { el: card, tasks: tasks, btns: btns, allDone: function () { return state.every(Boolean); } };
  }

  /* ------------------------------------------------------------------ */
  /* 1. BENCH                                                            */
  /* ------------------------------------------------------------------ */
  var VESSELS = {
    beaker: {
      cx: 180, mouth: 76, bottom: 195, top: 90, stand: 'tripod', burnerTop: 250,
      outer: 'M120,76 L120,190 Q120,199 129,199 L231,199 Q240,199 240,190 L240,76',
      inner: 'M123,79 L123,189 Q123,195 129,195 L231,195 Q237,195 237,189 L237,79 Z',
      hw: function () { return 57; }, anchor: [206, 176], glow: [92, 50, 176, 172], steam: [-14, 0, 14]
    },
    tube: {
      cx: 180, mouth: 48, bottom: 227, top: 64, stand: 'retort', burnerTop: 272,
      outer: 'M164,48 L164,214 A16,16 0 0 0 196,214 L196,48',
      inner: 'M167,50 L167,214 A13,13 0 0 0 193,214 L193,50 Z',
      hw: function (y) { return y > 214 ? Math.sqrt(Math.max(0, 169 - (y - 214) * (y - 214))) : 13; },
      anchor: [186, 206], glow: [136, 26, 88, 228], steam: [-6, 6]
    },
    flask: {
      cx: 180, mouth: 56, bottom: 195, top: 72, stand: 'tripod', burnerTop: 250,
      outer: 'M165,56 L165,108 L111,189 Q106,199 118,199 L242,199 Q254,199 249,189 L195,108 L195,56',
      inner: 'M168,58 L168,109 L115,190 Q112,195 121,195 L239,195 Q248,195 245,190 L192,109 L192,58 Z',
      hw: function (y) { return y < 109 ? 12 : 12 + (Math.min(y, 190) - 109) / 81 * 52; },
      anchor: [204, 180], glow: [92, 34, 176, 186], steam: [-7, 7]
    },
    dish: {
      cx: 180, mouth: 160, bottom: 197, top: 165, stand: 'tripod', burnerTop: 250,
      outer: 'M93,160 A87,40 0 0 0 267,160',
      inner: 'M97,161 A83,36 0 0 0 263,161 Z',
      hw: function (y) { var t = (y - 161) / 36; return 83 * Math.sqrt(Math.max(0, 1 - t * t)); },
      anchor: [206, 186], glow: [74, 118, 212, 112], steam: [-40, -12, 16, 42]
    }
  };

  function benchLab(el, lab, ctx, life) {
    var sh = Shell(el, lab, ctx, life, 'bench');
    var rm = sh.rm;
    var vname = VESSELS[lab.vessel] ? lab.vessel : (lab.vessel === 'none' ? 'none' : 'beaker');
    var V = VESSELS[vname] || { cx: 180, anchor: [180, 78], glow: [70, 60, 220, 210] };
    var id = 'l' + (++UID) + '_';
    var steps = Array.isArray(lab.steps) ? lab.steps.filter(function (x) { return x && typeof x === 'object'; }) : [];
    var start = lab.start && typeof lab.start === 'object' ? lab.start : {};

    /* materials and safety */
    var mats = Array.isArray(lab.materials) ? lab.materials.map(str).filter(Boolean) : [];
    if (mats.length) {
      sh.top.appendChild(h('div', { class: 'l-mats' }, [
        h('span', { class: 'l-matsh', text: 'You need' }),
        h('ul', { class: 'l-chips' }, mats.map(function (m) { return h('li', { class: 'l-chip', text: m }); }))
      ]));
    }
    if (lab.safety) {
      sh.top.appendChild(h('div', { class: 'l-safety', role: 'note' }, [icon(IC.warn), h('p', null, [h('b', { text: 'Safety: ' }), str(lab.safety)])]));
    }

    /* stage */
    var stage = h('div', { class: 'l-stage l-bench' + (vname === 'none' ? ' l-none' : '') });
    var svg = s('svg', { viewBox: '0 0 420 340', class: 'l-svg', role: 'img', 'aria-label': 'Lab bench: ' + (str(lab.title) || 'experiment') });
    stage.appendChild(svg);
    sh.main.appendChild(stage);

    var defs = s('defs', null, svg);
    var gWall = s('linearGradient', { id: id + 'wall', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#0c1a4a' }, gWall);
    s('stop', { offset: 1, 'stop-color': '#081132' }, gWall);
    var gBench = s('linearGradient', { id: id + 'bench', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#34478f' }, gBench);
    s('stop', { offset: 0.25, 'stop-color': '#1d2a63' }, gBench);
    s('stop', { offset: 1, 'stop-color': '#121b46' }, gBench);
    var gMetal = s('linearGradient', { id: id + 'metal', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    s('stop', { offset: 0, 'stop-color': '#475569' }, gMetal);
    s('stop', { offset: 0.45, 'stop-color': '#cbd5e1' }, gMetal);
    s('stop', { offset: 1, 'stop-color': '#334155' }, gMetal);
    var gShade = s('linearGradient', { id: id + 'shade', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    s('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0.28 }, gShade);
    s('stop', { offset: 0.3, 'stop-color': '#fff', 'stop-opacity': 0.08 }, gShade);
    s('stop', { offset: 0.7, 'stop-color': '#000', 'stop-opacity': 0 }, gShade);
    s('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': 0.3 }, gShade);
    var gDepth = s('linearGradient', { id: id + 'depth', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0.12 }, gDepth);
    s('stop', { offset: 0.25, 'stop-color': '#000', 'stop-opacity': 0 }, gDepth);
    s('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': 0.22 }, gDepth);
    var gFlame = s('linearGradient', { id: id + 'flame', x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
    s('stop', { offset: 0, 'stop-color': '#1d4ed8', 'stop-opacity': 0.95 }, gFlame);
    s('stop', { offset: 0.5, 'stop-color': '#60a5fa', 'stop-opacity': 0.85 }, gFlame);
    s('stop', { offset: 0.85, 'stop-color': '#a78bfa', 'stop-opacity': 0.45 }, gFlame);
    s('stop', { offset: 1, 'stop-color': '#f9a8d4', 'stop-opacity': 0.1 }, gFlame);
    var gSpot = s('linearGradient', { id: id + 'spot', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#c7d7ff', 'stop-opacity': 0.16 }, gSpot);
    s('stop', { offset: 1, 'stop-color': '#c7d7ff', 'stop-opacity': 0 }, gSpot);
    var gMerc = s('linearGradient', { id: id + 'merc', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    s('stop', { offset: 0, 'stop-color': '#b91c1c' }, gMerc);
    s('stop', { offset: 0.45, 'stop-color': '#f87171' }, gMerc);
    s('stop', { offset: 1, 'stop-color': '#991b1b' }, gMerc);
    var fBlur = s('filter', { id: id + 'blur', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
    s('feGaussianBlur', { stdDeviation: 18 }, fBlur);
    var fSoft = s('filter', { id: id + 'soft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs);
    s('feGaussianBlur', { stdDeviation: 2.2 }, fSoft);
    if (V.inner) {
      var clip = s('clipPath', { id: id + 'clip' }, defs);
      s('path', { d: V.inner }, clip);
    }

    /* background */
    s('rect', { x: 0, y: 0, width: 420, height: 300, fill: 'url(#' + id + 'wall)' }, svg);
    var tiles = s('g', { opacity: 0.18, stroke: '#3b5bbf', 'stroke-width': 1 }, svg);
    for (var ty = 40; ty < 296; ty += 40) s('line', { x1: 0, y1: ty, x2: 420, y2: ty }, tiles);
    for (var tx = 30; tx < 420; tx += 60) s('line', { x1: tx, y1: 0, x2: tx, y2: 296 }, tiles);
    s('rect', { x: 0, y: 296, width: 420, height: 44, fill: 'url(#' + id + 'bench)' }, svg);
    s('rect', { x: 0, y: 296, width: 420, height: 2, fill: '#5b72c9', opacity: 0.7 }, svg);
    s('ellipse', { cx: V.cx, cy: 300, rx: 110, ry: 7, fill: '#000', opacity: 0.25 }, svg);

    /* glow (behind the vessel) */
    var glowG = s('g', { class: 'l-glow' }, svg);
    var glowShape = vname === 'none'
      ? s('circle', { cx: 180, cy: 150, r: 86, fill: '#22d3ee', filter: 'url(#' + id + 'blur)' }, glowG)
      : s('rect', { x: V.glow[0], y: V.glow[1], width: V.glow[2], height: V.glow[3], rx: 40, fill: '#22d3ee', filter: 'url(#' + id + 'blur)' }, glowG);

    var flameG = null, gauzeHeat = null, steamG = null;
    var liquid = null, cloud = null, menisc = null, liqG = null, bubG = null, pptG = null, sed = null, lumpG = null;

    if (vname === 'none') {
      /* clean stage: spotlight, pedestal, focus ring */
      s('path', { d: 'M150,0 L210,0 L272,250 L88,250 Z', fill: 'url(#' + id + 'spot)' }, svg);
      var ring = s('g', { class: 'l-focus' }, svg);
      s('circle', { cx: 180, cy: 150, r: 74, fill: 'none', stroke: '#22d3ee', 'stroke-width': 2, 'stroke-dasharray': '6 10', opacity: 0.55 }, ring);
      s('ellipse', { cx: 180, cy: 292, rx: 74, ry: 9, fill: '#0a1030' }, svg);
      s('path', { d: 'M108,250 L108,290 A72,10 0 0 0 252,290 L252,250 Z', fill: '#1c2a66' }, svg);
      s('ellipse', { cx: 180, cy: 250, rx: 72, ry: 13, fill: '#2d3f8c', stroke: '#5b72c9', 'stroke-width': 1.5 }, svg);
      s('ellipse', { cx: 180, cy: 250, rx: 46, ry: 7, fill: '#3a4fa6', opacity: 0.6 }, svg);
    } else {
      /* stand */
      if (V.stand === 'tripod') {
        s('line', { x1: 180, y1: 206, x2: 180, y2: 294, stroke: '#475569', 'stroke-width': 4, opacity: 0.6 }, svg);
      } else {
        s('rect', { x: 34, y: 288, width: 104, height: 10, rx: 3, fill: '#475569' }, svg);
        s('rect', { x: 34, y: 288, width: 104, height: 2, fill: '#94a3b8', opacity: 0.6 }, svg);
        s('rect', { x: 66, y: 20, width: 7, height: 270, rx: 3, fill: 'url(#' + id + 'metal)' }, svg);
        s('rect', { x: 73, y: 88, width: 88, height: 7, rx: 2, fill: '#64748b' }, svg);
        s('rect', { x: 59, y: 83, width: 21, height: 17, rx: 4, fill: '#334155', stroke: '#64748b' }, svg);
      }
      /* burner */
      var bt = V.burnerTop, bx = V.cx;
      s('path', { d: 'M' + (bx + 26) + ',293 C' + (bx + 60) + ',293 ' + (bx + 70) + ',304 ' + (bx + 128) + ',304', stroke: '#c2410c', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, svg);
      s('path', { d: 'M' + (bx - 34) + ',297 L' + (bx + 34) + ',297 L' + (bx + 22) + ',285 L' + (bx - 22) + ',285 Z', fill: '#475569' }, svg);
      s('rect', { x: bx - 8, y: bt, width: 16, height: 286 - bt, fill: 'url(#' + id + 'metal)' }, svg);
      s('rect', { x: bx - 11, y: 271, width: 22, height: 9, rx: 2, fill: '#64748b' }, svg);
      s('rect', { x: bx - 3, y: 273, width: 6, height: 5, rx: 1, fill: '#0f172a' }, svg);
      s('rect', { x: bx - 10, y: bt - 2, width: 20, height: 4, rx: 2, fill: '#94a3b8' }, svg);
      flameG = s('g', { class: 'l-flame', transform: 'translate(' + bx + ',' + (bt - 1) + ')' }, svg);
      s('path', { class: 'l-fl-o', d: 'M0,2 C-12,-8 -10,-25 0,-46 C10,-25 12,-8 0,2 Z', fill: 'url(#' + id + 'flame)' }, flameG);
      s('path', { class: 'l-fl-i', d: 'M0,0 C-5,-6 -4.5,-14 0,-25 C4.5,-14 5,-6 0,0 Z', fill: '#bfdbfe', opacity: 0.9 }, flameG);
      if (V.stand === 'tripod') {
        s('line', { x1: 106, y1: 205, x2: 90, y2: 296, stroke: '#64748b', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
        s('line', { x1: 254, y1: 205, x2: 270, y2: 296, stroke: '#64748b', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
        s('rect', { x: 100, y: 203, width: 160, height: 5, rx: 2, fill: '#475569' }, svg);
        s('rect', { x: 94, y: 199, width: 172, height: 5, rx: 2, fill: '#64748b' }, svg);
        var mesh = s('g', { stroke: '#94a3b8', 'stroke-width': 0.8, opacity: 0.7 }, svg);
        for (var mx = 100; mx < 262; mx += 8) s('line', { x1: mx, y1: 199, x2: mx, y2: 204 }, mesh);
        s('ellipse', { cx: 180, cy: 201.5, rx: 34, ry: 2.5, fill: '#e2e8f0', opacity: 0.55 }, svg);
        gauzeHeat = s('ellipse', { class: 'l-heat', cx: 180, cy: 201.5, rx: 40, ry: 3.5, fill: '#fb923c' }, svg);
      }

      /* vessel: back rim, glass tint */
      if (vname === 'beaker') s('ellipse', { cx: 180, cy: 76, rx: 60, ry: 5, fill: 'none', stroke: '#dbeafe', 'stroke-opacity': 0.3, 'stroke-width': 1.5 }, svg);
      if (vname === 'tube') s('ellipse', { cx: 180, cy: 48, rx: 16, ry: 3, fill: 'none', stroke: '#dbeafe', 'stroke-opacity': 0.3, 'stroke-width': 1.5 }, svg);
      if (vname === 'flask') s('ellipse', { cx: 180, cy: 56, rx: 15, ry: 3, fill: 'none', stroke: '#dbeafe', 'stroke-opacity': 0.3, 'stroke-width': 1.5 }, svg);
      s('path', { d: V.inner, fill: '#bfdbfe', opacity: 0.07 }, svg);

      /* liquid, clipped by the inside of the vessel */
      liqG = s('g', { 'clip-path': 'url(#' + id + 'clip)' }, svg);
      liquid = s('g', null, liqG);
      var liqBase = s('rect', { x: 0, y: 300, width: 420, height: 320, fill: '#dbeafe' }, liquid);
      s('rect', { x: V.cx - V.hw(V.bottom - 20) - 2, y: 0, width: 2 * V.hw(V.bottom - 20) + 4, height: 340, fill: 'url(#' + id + 'shade)', class: 'l-liqshade' }, liquid);
      cloud = s('rect', { x: 0, y: 300, width: 420, height: 320, fill: '#f1f5f9', opacity: 0 }, liquid);
      var depth = s('rect', { x: 0, y: 300, width: 420, height: 320, fill: 'url(#' + id + 'depth)' }, liquid);
      menisc = s('ellipse', { cx: V.cx, cy: 300, rx: 50, ry: 3.2, fill: '#fff', opacity: 0.55 }, liquid);
      liquid._base = liqBase; liquid._depth = depth;
      sed = s('path', { d: '', fill: '#f1f5f9', opacity: 0.95 }, liqG);
      pptG = s('g', null, liqG);
      bubG = s('g', null, liqG);
      lumpG = s('g', null, liqG);

      /* vessel front */
      s('path', { d: V.outer, fill: 'none', stroke: '#e0ecff', 'stroke-opacity': 0.85, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
      var hl = s('g', { stroke: '#fff', 'stroke-linecap': 'round', fill: 'none' }, svg);
      if (vname === 'beaker') {
        s('path', { d: 'M116,76 L244,76', stroke: '#e0ecff', 'stroke-width': 5, opacity: 0.9 }, svg);
        s('path', { d: 'M116,76 q-5,-2 -8,-7', stroke: '#e0ecff', 'stroke-width': 3, fill: 'none', opacity: 0.8 }, svg);
        s('path', { d: 'M131,92 L131,186', 'stroke-width': 5, opacity: 0.32 }, hl);
        s('path', { d: 'M140,98 L140,134', 'stroke-width': 2.5, opacity: 0.22 }, hl);
        s('path', { d: 'M231,94 L231,180', 'stroke-width': 2, opacity: 0.14 }, hl);
        var gr = s('g', { stroke: '#e0ecff', 'stroke-width': 1.6, opacity: 0.5 }, svg);
        [108, 128, 148, 168].forEach(function (y) { s('line', { x1: 214, y1: y, x2: 232, y2: y }, gr); });
        [118, 138, 158, 178].forEach(function (y) { s('line', { x1: 224, y1: y, x2: 232, y2: y }, gr); });
      } else if (vname === 'tube') {
        s('path', { d: 'M160,48 L200,48', stroke: '#e0ecff', 'stroke-width': 4, opacity: 0.9 }, svg);
        s('path', { d: 'M171,60 L171,212', 'stroke-width': 3.5, opacity: 0.35 }, hl);
        s('path', { d: 'M189,64 L189,200', 'stroke-width': 1.5, opacity: 0.15 }, hl);
        /* clamp over the tube */
        s('rect', { x: 156, y: 82, width: 48, height: 18, rx: 5, fill: '#475569', stroke: '#94a3b8', 'stroke-width': 1 }, svg);
        s('rect', { x: 200, y: 86, width: 10, height: 10, rx: 2, fill: '#334155' }, svg);
      } else if (vname === 'flask') {
        s('path', { d: 'M161,56 L199,56', stroke: '#e0ecff', 'stroke-width': 4, opacity: 0.9 }, svg);
        s('path', { d: 'M171,66 L171,104', 'stroke-width': 3, opacity: 0.32 }, hl);
        s('path', { d: 'M152,128 L126,170', 'stroke-width': 4, opacity: 0.28 }, hl);
        s('path', { d: 'M212,130 L234,166', 'stroke-width': 2, opacity: 0.12 }, hl);
      } else if (vname === 'dish') {
        s('ellipse', { cx: 180, cy: 160, rx: 87, ry: 7, fill: 'none', stroke: '#e0ecff', 'stroke-opacity': 0.85, 'stroke-width': 2.5 }, svg);
        s('path', { d: 'M110,172 Q128,191 160,196', 'stroke-width': 3.5, opacity: 0.32 }, hl);
      }

      steamG = s('g', { class: 'l-steam' }, svg);
      (V.steam || [0]).forEach(function (dx, i) {
        var w = s('g', { transform: 'translate(' + (V.cx + dx) + ',' + (V.mouth - 6) + ')' }, steamG);
        s('path', { class: 'l-wisp', style: 'animation-delay:' + (i * 0.55) + 's', d: 'M0,0 C-9,-12 9,-24 0,-36 C-9,-48 7,-58 0,-70', stroke: '#f8fafc', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', filter: 'url(#' + id + 'soft)' }, w);
      });
    }

    /* thermometer */
    var thG = s('g', { class: 'l-thermo' }, svg);
    var TX = 352;
    function tempY(t) { return 250 - (clamp(t, -10, 110) + 10) / 120 * 186; }
    s('rect', { x: TX - 9, y: 54, width: 18, height: 210, rx: 9, fill: '#0b1238', stroke: '#dbeafe', 'stroke-opacity': 0.7, 'stroke-width': 2 }, thG);
    var thTicks = s('g', { stroke: '#a6b4da', 'stroke-width': 1.4 }, thG);
    for (var tt = -10; tt <= 110; tt += 10) {
      var yy = tempY(tt), big = tt === 0 || tt === 100;
      s('line', { x1: TX + 11, y1: yy, x2: TX + (big ? 22 : 16), y2: yy }, thTicks);
    }
    s('text', { x: TX + 25, y: tempY(0) + 5, 'font-size': 14, fill: '#a6b4da', class: 'l-svgtxt', text: '0' }, thG);
    s('text', { x: TX + 25, y: tempY(100) + 5, 'font-size': 14, fill: '#a6b4da', class: 'l-svgtxt', text: '100' }, thG);
    var merc = s('rect', { x: TX - 4, y: 200, width: 8, height: 70, rx: 4, fill: 'url(#' + id + 'merc)' }, thG);
    s('circle', { cx: TX, cy: 272, r: 13, fill: '#dc2626', stroke: '#dbeafe', 'stroke-opacity': 0.7, 'stroke-width': 2 }, thG);
    s('circle', { cx: TX - 4, cy: 268, r: 3.5, fill: '#fff', opacity: 0.5 }, thG);
    s('path', { d: 'M' + (TX - 4) + ',62 L' + (TX - 4) + ',250', stroke: '#fff', 'stroke-width': 2, opacity: 0.25, 'stroke-linecap': 'round' }, thG);
    s('rect', { x: TX - 40, y: 14, width: 80, height: 32, rx: 16, fill: '#0e1840', stroke: '#22d3ee', 'stroke-width': 1.5 }, thG);
    var thTxt = s('text', { x: TX, y: 36, 'font-size': 18, 'font-weight': 700, 'text-anchor': 'middle', fill: '#fff', class: 'l-svgtxt', text: '' }, thG);

    /* label callout */
    var labG = s('g', { class: 'l-callout' }, svg);

    /* big observation card for vessel "none" */
    var ocard = null, ocNum = null, ocText = null;
    if (vname === 'none') {
      ocNum = h('span', { class: 'l-ocnum', text: 'Ready' });
      ocText = h('p', { class: 'l-octext', text: 'Press the first step to begin the experiment.' });
      ocard = h('div', { class: 'l-ocard', 'aria-live': 'polite' }, [ocNum, ocText]);
      stage.appendChild(ocard);
    }

    /* ---- state ---- */
    var tgt = {}, cur = {};
    var bubbles = [], bubOn = false, ppts = [], pptCol = null, pptSpawn = 0, sedH = 0, sedT = 0, cloudA = 0, cloudT = 0;
    var thermoShown = false;

    function surfaceY() { return V.bottom - cur.level * (V.bottom - V.top); }

    function setGlow(c) {
      if (c) { glowShape.setAttribute('fill', c); glowG.classList.add('is-on'); stage.style.setProperty('--lglow', c); }
      else { glowG.classList.remove('is-on'); stage.style.removeProperty('--lglow'); }
    }
    function setFlame(on) {
      if (!flameG) return;
      flameG.classList.toggle('is-on', !!on);
      if (gauzeHeat) gauzeHeat.classList.toggle('is-on', !!on);
    }
    function setSteam(on) { if (steamG) steamG.classList.toggle('is-on', !!on); }
    function setTempTarget(t) {
      if (t == null || !isFinite(+t)) { tgt.temp = null; thG.classList.remove('is-on'); thermoShown = false; return; }
      tgt.temp = +t;
      if (cur.temp == null) cur.temp = +t;
      thG.classList.add('is-on');
      thermoShown = true;
    }
    function setLabel(text) {
      while (labG.firstChild) labG.removeChild(labG.firstChild);
      text = str(text).trim();
      if (!text) { labG.classList.remove('is-on'); return; }
      if (text.length > 42) text = text.slice(0, 41) + '\u2026';
      var fs = 17;
      var te = s('text', { x: 0, y: 0, 'font-size': fs, 'font-weight': 700, fill: '#fff', class: 'l-svgtxt', text: text }, labG);
      var w = 0;
      try { w = te.getComputedTextLength(); } catch (e) { w = 0; }
      if (!w) w = text.length * 9.2;
      var maxW = 226;
      if (w > maxW) { fs = Math.max(13, Math.floor(fs * maxW / w)); te.setAttribute('font-size', fs); w = maxW; }
      var bw = w + 26, bh = 36;
      /* box goes top-left so it never covers the thermometer */
      var bxx = 12, byy = 14;
      var ax = V.anchor[0], ay = V.anchor[1];
      var lx = bxx + Math.min(bw - 16, Math.max(16, ax - bxx)), ly = byy + bh;
      var line = s('path', { d: 'M' + lx + ',' + ly + ' L' + ax + ',' + ay, stroke: '#22d3ee', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '4 4' }, null);
      labG.insertBefore(line, te);
      var pulse = s('circle', { class: 'l-pulse', cx: ax, cy: ay, r: 9, fill: 'none', stroke: '#22d3ee', 'stroke-width': 2 }, null);
      labG.insertBefore(pulse, te);
      labG.insertBefore(s('circle', { cx: ax, cy: ay, r: 4.5, fill: '#22d3ee' }, null), te);
      labG.insertBefore(s('rect', { x: bxx, y: byy, width: bw, height: bh, rx: 12, fill: '#0e1840', stroke: '#22d3ee', 'stroke-width': 1.5, opacity: 0.96 }, null), te);
      te.setAttribute('x', bxx + 13);
      te.setAttribute('y', byy + bh / 2 + fs * 0.35);
      labG.classList.remove('is-on');
      void labG.getBoundingClientRect();
      labG.classList.add('is-on');
    }
    function lumpPath(cx, cy, r, seed) {
      var pts = [], n = 7;
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2, rr = r * (0.72 + 0.28 * Math.abs(Math.sin(seed * 9.1 + i * 2.3)));
        pts.push((cx + Math.cos(a) * rr * 1.15).toFixed(1) + ',' + (cy + Math.sin(a) * rr * 0.8).toFixed(1));
      }
      return 'M' + pts.join(' L') + ' Z';
    }
    function setSolid(c) {
      if (!lumpG) return;
      var old = Array.prototype.slice.call(lumpG.childNodes);
      old.forEach(function (n) { n.classList.add('l-gone'); });
      life.timeout(function () { old.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); }, rm ? 0 : 500);
      if (!c) return;
      var count = vname === 'tube' ? 4 : vname === 'dish' ? 6 : 7;
      var baseW = V.hw(V.bottom - 6) * 0.75;
      for (var i = 0; i < count; i++) {
        var fx = count === 1 ? 0 : (i / (count - 1) * 2 - 1);
        var x = V.cx + fx * baseW + Math.sin(i * 7.3) * 3;
        var yBase = vname === 'tube' ? V.bottom - 5 - Math.abs(fx) * 6 : V.bottom - 5;
        var r = (vname === 'tube' ? 4.5 : 6.5) + Math.abs(Math.sin(i * 3.7)) * 3;
        var g = s('g', { class: 'l-lump' + (rm ? '' : ' l-drop'), style: 'animation-delay:' + (i * 0.06) + 's' }, lumpG);
        s('path', { d: lumpPath(x, yBase - r * 0.5, r, i + 1), fill: c, stroke: shade(c, -0.35), 'stroke-width': 1.2 }, g);
        s('ellipse', { cx: x - r * 0.3, cy: yBase - r * 0.85, rx: r * 0.35, ry: r * 0.18, fill: '#fff', opacity: 0.35 }, g);
      }
    }
    function setBubbles(on) {
      bubOn = !!on;
      if (rm && bubG) {
        while (bubG.firstChild) bubG.removeChild(bubG.firstChild);
        bubbles = [];
        if (bubOn) {
          var Y = V.bottom - tgt.level * (V.bottom - V.top);
          for (var i = 0; i < 12; i++) {
            var y = Y + 6 + (V.bottom - Y - 10) * ((i * 37) % 100) / 100;
            var hwv = V.hw(y) * 0.75;
            s('circle', { cx: V.cx + (((i * 53) % 100) / 50 - 1) * hwv, cy: y, r: 2 + (i % 3), fill: '#fff', 'fill-opacity': 0.18, stroke: '#fff', 'stroke-opacity': 0.75, 'stroke-width': 1 }, bubG);
          }
        }
      }
    }
    function startPpt(c) {
      if (!pptG) return;
      pptCol = c;
      ppts.forEach(function (p) { if (p.el.parentNode) p.el.parentNode.removeChild(p.el); });
      ppts = [];
      if (!c) { sedT = 0; cloudT = 0; return; }
      sed.setAttribute('fill', c);
      cloud.setAttribute('fill', c);
      sedT = vname === 'tube' ? 12 : vname === 'dish' ? 6 : 11;
      if (rm) { sedH = sedT; cloudA = 0.2; cloudT = 0.2; return; }
      pptSpawn = 70;
      cloudT = 0.55;
      life.timeout(function () { if (pptCol === c) cloudT = 0.2; }, 2600);
    }

    function applyFx(fx) {
      if (!fx || typeof fx !== 'object') return;
      if ('color' in fx) tgt.color = fx.color ? col(fx.color, tgt.color || '#dbeafe') : null;
      if ('level' in fx) tgt.level = clamp01(fx.level);
      if (tgt.color && tgt.level <= 0.001 && !('level' in fx)) tgt.level = 0.5;
      if ('bubbles' in fx) setBubbles(fx.bubbles);
      if ('ppt' in fx) startPpt(fx.ppt ? col(fx.ppt, '#f1f5f9') : null);
      if ('solid' in fx) setSolid(fx.solid ? col(fx.solid, '#9aa0a6') : null);
      if ('flame' in fx) { setFlame(fx.flame); if (fx.flame) sh.sfx('whoosh'); }
      if ('steam' in fx) setSteam(fx.steam);
      if ('glow' in fx) setGlow(fx.glow ? col(fx.glow, '#22d3ee') : null);
      if ('temp' in fx) setTempTarget(fx.temp);
      if ('label' in fx) setLabel(fx.label);
    }

    function resetState() {
      tgt.color = start.color ? col(start.color, '#dbeafe') : null;
      tgt.level = start.level != null ? clamp01(start.level) : (tgt.color ? 0.5 : 0);
      cur.level = tgt.level;
      cur.rgb = hexRgb(tgt.color || '#dbeafe');
      cur.alpha = tgt.color ? 1 : 0;
      cur.temp = null; tgt.temp = null;
      bubbles.forEach(function (b) { if (b.el.parentNode) b.el.parentNode.removeChild(b.el); });
      bubbles = [];
      setBubbles(false);
      startPpt(null); sedH = 0; cloudA = 0;
      setSolid(start.solid ? col(start.solid, '#9aa0a6') : null);
      setFlame(false); setSteam(false); setGlow(null);
      setTempTarget(start.temp);
      setLabel(start.label);
      if (ocard) { ocNum.textContent = 'Ready'; ocText.textContent = 'Press the first step to begin the experiment.'; }
      draw(true);
    }

    var lastDrawn = {};
    function draw(force) {
      if (liquid) {
        var Y = surfaceY();
        var rgb = rgbStr(cur.rgb);
        if (force || Math.abs(Y - lastDrawn.Y) > 0.05) {
          liquid._base.setAttribute('y', Y); cloud.setAttribute('y', Y); liquid._depth.setAttribute('y', Y);
          liquid._depth.setAttribute('height', Math.max(1, V.bottom + 40 - Y));
          menisc.setAttribute('cy', Y);
          menisc.setAttribute('rx', Math.max(0, V.hw(Y) - 0.5));
          lastDrawn.Y = Y;
        }
        if (force || rgb !== lastDrawn.rgb) {
          liquid._base.setAttribute('fill', rgb);
          menisc.setAttribute('fill', rgbStr(mixRgb(cur.rgb, [255, 255, 255], 0.55)));
          lastDrawn.rgb = rgb;
        }
        var al = cur.level < 0.01 ? 0 : cur.alpha;
        if (force || Math.abs(al - lastDrawn.al) > 0.005) { liquid.setAttribute('opacity', al.toFixed(3)); lastDrawn.al = al; }
        if (force || Math.abs(cloudA - lastDrawn.cl) > 0.003) { cloud.setAttribute('opacity', (cloudA * al).toFixed(3)); lastDrawn.cl = cloudA; }
        if (force || Math.abs(sedH - lastDrawn.sed) > 0.02) {
          if (sedH < 0.2) sed.setAttribute('d', '');
          else {
            var b = V.bottom + 1, w = V.hw(V.bottom - 8) + 4, cx = V.cx;
            sed.setAttribute('d', 'M' + (cx - w) + ',' + (b + 4) + ' L' + (cx - w) + ',' + (b - sedH * 0.55) + ' Q' + cx + ',' + (b - sedH * 1.5) + ' ' + (cx + w) + ',' + (b - sedH * 0.55) + ' L' + (cx + w) + ',' + (b + 4) + ' Z');
          }
          lastDrawn.sed = sedH;
        }
      }
      if (cur.temp != null && (force || Math.abs(cur.temp - lastDrawn.t) > 0.05)) {
        var my = tempY(cur.temp);
        merc.setAttribute('y', my); merc.setAttribute('height', Math.max(4, 272 - my));
        thTxt.textContent = fmtTemp(cur.temp);
        lastDrawn.t = cur.temp;
      }
    }

    function frame(dt) {
      var k = rm ? 1 : 1 - Math.exp(-dt * 3);
      cur.level += (tgt.level - cur.level) * k;
      var trgb = hexRgb(tgt.color || rgbToHex(cur.rgb));
      cur.rgb = mixRgb(cur.rgb, trgb, rm ? 1 : 1 - Math.exp(-dt * 2.2));
      cur.alpha += ((tgt.color ? 1 : 0) - cur.alpha) * k;
      if (tgt.temp != null) {
        if (cur.temp == null) cur.temp = tgt.temp;
        cur.temp += (tgt.temp - cur.temp) * (rm ? 1 : 1 - Math.exp(-dt * 1.6));
      }
      cloudA += (cloudT - cloudA) * (rm ? 1 : 1 - Math.exp(-dt * (cloudT > cloudA ? 3 : 0.6)));
      sedH += (sedT - sedH) * (rm ? 1 : 1 - Math.exp(-dt * 0.5));

      if (liquid && !rm) {
        var Y = surfaceY();
        var hasLiquid = cur.alpha > 0.3 && cur.level > 0.04;
        /* bubbles */
        if (bubOn && hasLiquid && bubbles.length < 42 && Math.random() < dt * 26) {
          var by = V.bottom - 4 - Math.random() * 6, hwv = V.hw(by) * 0.8;
          var bb = { x: V.cx + rand(-hwv, hwv), y: by, r: rand(1.5, 4.2), v: rand(28, 58), ph: Math.random() * 6 };
          bb.el = s('circle', { r: bb.r, fill: '#fff', 'fill-opacity': 0.16, stroke: '#fff', 'stroke-opacity': 0.8, 'stroke-width': 1 }, bubG);
          bubbles.push(bb);
        }
        for (var i = bubbles.length - 1; i >= 0; i--) {
          var b = bubbles[i];
          b.y -= b.v * dt; b.v += 14 * dt; b.ph += dt * 7;
          var lim = V.hw(b.y) - b.r - 1;
          var x = clamp(b.x + Math.sin(b.ph) * 1.6, V.cx - lim, V.cx + lim);
          if (b.y <= Y + b.r || !hasLiquid) {
            if (b.el.parentNode) b.el.parentNode.removeChild(b.el);
            bubbles.splice(i, 1);
            continue;
          }
          b.el.setAttribute('cx', x.toFixed(1)); b.el.setAttribute('cy', b.y.toFixed(1));
        }
        /* precipitate particles */
        if (pptCol && pptSpawn > 0 && hasLiquid) {
          var nspawn = Math.min(pptSpawn, Math.ceil(dt * 70));
          for (var j = 0; j < nspawn; j++) {
            var py = rand(Y + 4, V.bottom - 10), phw = V.hw(py) * 0.85;
            var p = { x: V.cx + rand(-phw, phw), y: py, r: rand(1.2, 2.6), v: rand(6, 16), ph: Math.random() * 6 };
            p.el = s('circle', { r: p.r, fill: pptCol, opacity: 0.95 }, pptG);
            ppts.push(p);
          }
          pptSpawn -= nspawn;
        }
        for (var q = ppts.length - 1; q >= 0; q--) {
          var pp = ppts[q];
          pp.y += pp.v * dt; pp.ph += dt * 2;
          var floor = V.bottom - sedH * 0.8 - pp.r;
          if (pp.y >= floor) {
            if (pp.el.parentNode) pp.el.parentNode.removeChild(pp.el);
            ppts.splice(q, 1);
            continue;
          }
          pp.el.setAttribute('cx', (pp.x + Math.sin(pp.ph) * 2).toFixed(1)); pp.el.setAttribute('cy', pp.y.toFixed(1));
        }
      }
      draw(false);
    }
    function rgbToHex(a) {
      return '#' + a.map(function (v) { var x = Math.round(clamp(v, 0, 255)).toString(16); return x.length < 2 ? '0' + x : x; }).join('');
    }

    /* ---- steps panel ---- */
    var counter = h('span', { class: 'l-count' });
    var dots = h('div', { class: 'l-dots' });
    var goTxt = h('span', { class: 'l-gotxt' });
    var goBtn = h('button', { type: 'button', class: 'l-go' }, [icon(IC.play), goTxt]);
    var doneList = h('ol', { class: 'l-donelist' });
    var redo = h('button', { type: 'button', class: 'l-btn l-redo', hidden: true }, [icon(IC.redo), 'Redo the experiment']);
    var allDone = h('p', { class: 'l-alldone', hidden: true, text: 'All steps done. Read the conclusion below.' });
    var stepsCard = h('section', { class: 'l-card l-steps', 'aria-label': 'Experiment steps' }, [
      h('div', { class: 'l-cardh' }, [icon(IC.flask), h('span', { text: 'Experiment steps' }), counter]),
      dots, goBtn, allDone, doneList, redo
    ]);
    sh.side.appendChild(stepsCard);
    sh.side.appendChild(sh.obsCard);

    var idx = 0, run = 0, busy = false;
    function renderStep() {
      dots.textContent = '';
      steps.forEach(function (st, i) { dots.appendChild(h('i', { class: i < idx ? 'is-done' : i === idx ? 'is-now' : '' })); });
      if (idx < steps.length) {
        counter.textContent = 'Step ' + (idx + 1) + ' of ' + steps.length;
        goTxt.textContent = str(steps[idx].b) || 'Next step';
        goBtn.hidden = false; allDone.hidden = true;
        goBtn.classList.remove('l-swap'); void goBtn.offsetWidth; if (!rm) goBtn.classList.add('l-swap');
      } else {
        counter.textContent = steps.length ? 'Done' : '';
        goBtn.hidden = true; allDone.hidden = false;
      }
    }
    life.on(goBtn, 'click', function () {
      if (busy || idx >= steps.length) return;
      busy = true;
      var st = steps[idx], my = run;
      sh.sfx('click');
      goBtn.classList.add('is-busy');
      goBtn.disabled = true;
      redo.hidden = false;
      applyFx(st.fx);
      doneList.appendChild(h('li', null, [icon(IC.check), h('span', { text: str(st.b) })]));
      life.timeout(function () {
        if (my !== run) return;
        sh.addObs(st.obs, true);
        if (ocard) {
          ocNum.textContent = 'Observation ' + (idx + 1);
          ocText.textContent = str(st.obs) || ' ';
          ocard.classList.remove('l-pop'); void ocard.offsetWidth; if (!rm) ocard.classList.add('l-pop');
        }
        sh.sfx('tick');
        idx++;
        busy = false;
        goBtn.disabled = false;
        goBtn.classList.remove('is-busy');
        renderStep();
        if (idx >= steps.length) sh.finish();
      }, rm ? 250 : 1300);
    });
    life.on(redo, 'click', function () {
      run++; busy = false; idx = 0;
      goBtn.disabled = false; goBtn.classList.remove('is-busy');
      doneList.textContent = '';
      sh.clearObs();
      sh.unfinish();
      redo.hidden = true;
      resetState();
      renderStep();
      sh.sfx('click');
    });

    resetState();
    renderStep();
    if (!steps.length) sh.finish();
    life.loop(frame);
  }

  /* ------------------------------------------------------------------ */
  /* 2. PARTICLES                                                        */
  /* ------------------------------------------------------------------ */
  var spriteCache = {};
  function sprite(color, r, dpr) {
    var key = color + '|' + r.toFixed(2) + '|' + dpr;
    if (spriteCache[key]) return spriteCache[key];
    var size = Math.ceil((r * 2 + 4) * dpr);
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');
    var m = size / 2, rr = r * dpr;
    var gr = g.createRadialGradient(m - rr * 0.35, m - rr * 0.4, rr * 0.1, m, m, rr);
    gr.addColorStop(0, shade(color, 0.7));
    gr.addColorStop(0.45, color);
    gr.addColorStop(1, shade(color, -0.4));
    g.fillStyle = gr;
    g.beginPath(); g.arc(m, m, rr, 0, Math.PI * 2); g.fill();
    var keys = Object.keys(spriteCache);
    if (keys.length > 80) spriteCache = {};
    spriteCache[key] = c;
    return c;
  }
  function dot(g, spr, x, y, r) { g.drawImage(spr, x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4); }
  function tankPath(g, x0, y0, x1, y1, rr) {
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x0, y1 - rr);
    g.quadraticCurveTo(x0, y1, x0 + rr, y1);
    g.lineTo(x1 - rr, y1);
    g.quadraticCurveTo(x1, y1, x1, y1 - rr);
    g.lineTo(x1, y0);
  }
  function drawTank(g, T, opt) {
    opt = opt || {};
    var pad = 5;
    g.save();
    tankPath(g, T.x0 - pad, T.y0 - pad - 6, T.x1 + pad, T.y1 + pad, 16);
    g.closePath();
    g.fillStyle = 'rgba(147,197,253,0.05)';
    g.fill();
    if (opt.water) {
      tankPath(g, T.x0 - pad + 2, opt.water, T.x1 + pad - 2, T.y1 + pad - 2, 14);
      g.closePath();
      var gr = g.createLinearGradient(0, opt.water, 0, T.y1);
      gr.addColorStop(0, opt.waterTop || 'rgba(96,165,250,0.22)');
      gr.addColorStop(1, opt.waterBot || 'rgba(37,99,235,0.30)');
      g.fillStyle = gr;
      g.fill();
      g.strokeStyle = 'rgba(219,234,254,0.55)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(T.x0 - pad + 3, opt.water); g.lineTo(T.x1 + pad - 3, opt.water); g.stroke();
    }
    tankPath(g, T.x0 - pad, T.y0 - pad - 6, T.x1 + pad, T.y1 + pad, 16);
    g.strokeStyle = opt.edge || 'rgba(224,236,255,0.8)';
    g.lineWidth = 3;
    g.lineJoin = 'round';
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.22)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(T.x0 + 6, T.y0 + 10); g.lineTo(T.x0 + 6, T.y1 - 18); g.stroke();
    if (opt.lid) {
      g.fillStyle = 'rgba(148,163,184,0.85)';
      g.fillRect(T.x0 - pad - 6, T.y0 - pad - 14, (T.x1 - T.x0) + 2 * pad + 12, 9);
      g.fillStyle = 'rgba(226,232,240,0.6)';
      g.fillRect(T.x0 - pad - 6, T.y0 - pad - 14, (T.x1 - T.x0) + 2 * pad + 12, 2);
    }
    g.restore();
  }
  function remap(list, oT, nT) {
    if (!oT) return;
    var sx = (nT.x1 - nT.x0) / Math.max(1, oT.x1 - oT.x0), sy = (nT.y1 - nT.y0) / Math.max(1, oT.y1 - oT.y0);
    list.forEach(function (p) {
      p.x = nT.x0 + (p.x - oT.x0) * sx; p.y = nT.y0 + (p.y - oT.y0) * sy;
      if (p.vx != null) { p.vx *= sx; p.vy *= sy; }
    });
  }
  function seg(life, sh, options, onPick, initial) {
    var wrap = h('div', { class: 'l-seg', role: 'group' });
    var btns = options.map(function (o, i) {
      var b = h('button', { type: 'button', class: 'l-segb', 'aria-pressed': i === initial ? 'true' : 'false', text: o });
      life.on(b, 'click', function () {
        btns.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
        sh.sfx('click');
        onPick(i);
      });
      wrap.appendChild(b);
      return b;
    });
    wrap._set = function (i) { btns.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); }); };
    return wrap;
  }

  function particlesLab(el, lab, ctx, life) {
    var sh = Shell(el, lab, ctx, life, 'particles');
    var box = h('div', { class: 'l-canvasbox' });
    var cv = h('canvas', { class: 'l-canvas', role: 'img' });
    var hudL = h('div', { class: 'l-hud' });
    var hudR = h('div', { class: 'l-hud l-hud-r' });
    add(box, [cv, hudL, hudR]);
    var ctrls = h('div', { class: 'l-ctrls' });
    add(sh.main, [box, ctrls]);
    var check = Checklist(lab.tasks, life, sh, 'Things to try', function (d, n) { if (d === n) sh.finish(); });
    add(sh.side, [check.el, sh.obsCard]);

    var g = cv.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var speed = sh.rm ? 0.6 : 1;
    var modes = { states: modeStates, diffusion: modeDiffusion, dissolve: modeDissolve, convection: modeConvection };
    var mk = modes[lab.mode] || modeStates;
    var api = {
      life: life, sh: sh, ctrls: ctrls, hudL: hudL, hudR: hudR, cv: cv, speed: speed,
      hud: function (elm, big, small) {
        var key = big + '|' + small;
        if (elm._k === key) return;
        elm._k = key;
        elm.textContent = '';
        add(elm, [h('b', { text: big }), small ? h('span', { text: small }) : null]);
      }
    };
    var sim = mk(api);
    if (!g) { box.appendChild(h('p', { class: 'l-err', text: 'This device cannot draw the simulation.' })); return; }

    function resize() {
      var r = box.getBoundingClientRect();
      var w = Math.max(240, Math.round(r.width)), hh = Math.max(220, Math.round(r.height));
      var nd = Math.min(window.devicePixelRatio || 1, 2);
      if (w === W && hh === H && nd === dpr) return;
      var ow = W, oh = H;
      W = w; H = hh; dpr = nd;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      sim.resize(W, H, ow, oh, dpr);
    }
    life.observe(box, resize);
    resize();
    var time = 0;
    life.loop(function (dt) {
      if (!W) return;
      dt *= speed;
      time += dt;
      var sub = dt > 0.02 ? 2 : 1;
      for (var i = 0; i < sub; i++) sim.step(dt / sub, time);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      sim.draw(g, time, dpr);
    });
  }

  /* ---- states of matter ---- */
  function modeStates(A) {
    var N = 64, COLS = 8, ROWS = 8;
    var T = 25, state = 'liquid', tank = null, r = 6, P = [], homes = [], dpr = 1, W = 0, H = 0;
    var logTimer = null, lastLogged = 'liquid';
    A.cv.setAttribute('aria-label', 'Particles of water in a sealed jar. Use the temperature slider to change the state.');

    var tempOut = h('output', { class: 'l-val', text: fmtTemp(T) });
    var slider = h('input', { type: 'range', min: -20, max: 120, step: 1, value: T, class: 'l-range', 'aria-label': 'Temperature in degrees Celsius' });
    var quick = h('div', { class: 'l-row' });
    [[-10, 'Freeze at \u221210 \u00B0C'], [25, 'Room 25 \u00B0C'], [110, 'Boil at 110 \u00B0C']].forEach(function (q) {
      var b = h('button', { type: 'button', class: 'l-btn', text: q[1] });
      A.life.on(b, 'click', function () { setT(q[0]); A.sh.sfx('click'); });
      quick.appendChild(b);
    });
    add(A.ctrls, [h('label', { class: 'l-sliderrow' }, [h('span', { class: 'l-lbl', text: 'Temperature' }), slider, tempOut]), quick]);
    A.life.on(slider, 'input', function () { setT(+slider.value, true); });

    function stateOf(t) { return t <= 0 ? 'solid' : t >= 100 ? 'gas' : 'liquid'; }
    var INFO = {
      solid: ['Solid (ice)', 'Particles packed in a pattern, only vibrating'],
      liquid: ['Liquid (water)', 'Particles close together, sliding past each other'],
      gas: ['Gas (steam)', 'Particles far apart, moving fast everywhere']
    };
    function setT(t, fromSlider) {
      T = clamp(Math.round(t), -20, 120);
      if (!fromSlider) slider.value = T;
      tempOut.textContent = fmtTemp(T);
      var st = stateOf(T);
      if (st !== state) {
        if (st === 'solid') assignHomes();
        if (state === 'solid') P.forEach(function (p) { p.vx = rand(-20, 20); p.vy = rand(-20, 0); });
        if (st === 'gas') P.forEach(function (p) { var a = Math.random() * 6.28; p.vx = Math.cos(a) * 120; p.vy = Math.sin(a) * 120 - 60; });
        state = st;
        A.sh.sfx('whoosh');
      }
      hud();
      if (logTimer) clearTimeout(logTimer);
      logTimer = setTimeout(function () {
        logTimer = null;
        if (A.life.dead || state === lastLogged) return;
        lastLogged = state;
        var msg = state === 'solid'
          ? 'At ' + fmtTemp(T) + ' the water is ice (a solid). Its particles are held in a fixed pattern and only vibrate in place.'
          : state === 'gas'
            ? 'At ' + fmtTemp(T) + ' the water is steam (a gas). Its particles are far apart and move fast in every direction, filling the jar.'
            : 'At ' + fmtTemp(T) + ' it is liquid water. The particles stay close together but slide past each other and take the shape of the jar.';
        A.sh.addObs(msg);
      }, 700);
    }
    A.life.add(function () { if (logTimer) clearTimeout(logTimer); });
    function hud() {
      var note = T === 0 ? '0 \u00B0C is the melting point of ice' : T === 100 ? '100 \u00B0C is the boiling point of water' : INFO[state][1];
      A.hud(A.hudL, INFO[state][0], note);
      A.hud(A.hudR, fmtTemp(T), 'temperature');
    }
    function layout() {
      r = clamp(Math.min(W, H * 1.5) / 46, 4.5, 9);
      var tw = clamp(W * 0.56, 220, 380);
      tank = { x0: W / 2 - tw / 2, x1: W / 2 + tw / 2, y0: H * 0.2, y1: H * 0.93 };
      var d = r * 2.22, sx = (tank.x0 + tank.x1) / 2 - (COLS - 1) * d / 2, by = tank.y1 - r - 3;
      homes = [];
      for (var row = 0; row < ROWS; row++) for (var c = 0; c < COLS; c++) homes.push({ x: sx + c * d, y: by - row * d * 0.92, row: row, col: c });
    }
    function assignHomes() {
      var ps = P.slice().sort(function (a, b) { return (b.y - a.y) || (a.x - b.x); });
      var order = homes.map(function (hm, i) { return i; });
      for (var row = 0; row < ROWS; row++) {
        var rowPs = ps.slice(row * COLS, row * COLS + COLS).sort(function (a, b) { return a.x - b.x; });
        rowPs.forEach(function (p, c) { p.home = order[row * COLS + c]; });
      }
    }
    function init() {
      P = [];
      for (var i = 0; i < N; i++) {
        P.push({ x: rand(tank.x0 + r, tank.x1 - r), y: rand(tank.y1 - (tank.y1 - tank.y0) * 0.35, tank.y1 - r), vx: rand(-30, 30), vy: rand(-30, 30), ph: Math.random() * 6.28, home: i });
      }
    }
    return {
      resize: function (w, hh, ow, oh, d) {
        var old = tank; W = w; H = hh; dpr = d;
        layout();
        if (!P.length) { init(); setT(T); } else remap(P, old, tank);
      },
      step: function (dt, t) {
        var sc = r / 6, x0 = tank.x0 + r + 1, x1 = tank.x1 - r - 1, y0 = tank.y0 + r + 1, y1 = tank.y1 - r - 1;
        var i, p;
        if (state === 'solid') {
          var amp = r * (0.08 + (T + 20) / 20 * 0.22);
          var kk = Math.min(1, dt * 5);
          for (i = 0; i < N; i++) {
            p = P[i];
            var hm = homes[p.home];
            var hx = hm.x + Math.sin(t * 21 + p.ph * 3) * amp, hy = hm.y + Math.cos(t * 17 + p.ph * 5) * amp;
            p.x += (hx - p.x) * kk; p.y += (hy - p.y) * kk;
          }
          return;
        }
        var gas = state === 'gas';
        var sig = (gas ? 900 : 150 + T * 4) * sc;
        var grav = gas ? 0 : 420 * sc;
        var damp = gas ? 0 : 1.6;
        for (i = 0; i < N; i++) {
          p = P[i];
          p.vx += gauss() * sig * Math.sqrt(dt) * 3;
          p.vy += gauss() * sig * Math.sqrt(dt) * 3 + grav * dt;
          if (damp) { var f = Math.exp(-damp * dt); p.vx *= f; p.vy *= f; }
          if (gas) {
            var sp = Math.hypot(p.vx, p.vy) || 1, vt = (150 + (T - 100) * 4) * sc;
            var m = 1 + (vt / sp - 1) * Math.min(1, dt * 3);
            p.vx *= m; p.vy *= m;
          } else {
            var sp2 = Math.hypot(p.vx, p.vy), cap = (70 + T * 0.9) * sc;
            if (sp2 > cap) { p.vx *= cap / sp2; p.vy *= cap / sp2; }
          }
          p.x += p.vx * dt; p.y += p.vy * dt;
        }
        var d2 = 2 * r, coh = 2.9 * r;
        for (i = 0; i < N; i++) {
          var a = P[i];
          for (var j = i + 1; j < N; j++) {
            var b = P[j], dx = b.x - a.x, dy = b.y - a.y;
            if (Math.abs(dx) > coh || Math.abs(dy) > coh) continue;
            var dd = Math.hypot(dx, dy) || 0.001;
            var nx = dx / dd, ny = dy / dd;
            if (dd < d2) {
              var ov = (d2 - dd) / 2;
              a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
              var rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
              if (rel < 0) {
                var e = gas ? 1 : 0.85;
                a.vx += nx * rel * e; a.vy += ny * rel * e; b.vx -= nx * rel * e; b.vy -= ny * rel * e;
              }
            } else if (!gas && dd < coh) {
              var pull = 90 * sc * dt;
              a.vx += nx * pull; a.vy += ny * pull; b.vx -= nx * pull; b.vy -= ny * pull;
            }
          }
        }
        var bounce = gas ? 1 : 0.5;
        for (i = 0; i < N; i++) {
          p = P[i];
          if (p.x < x0) { p.x = x0; p.vx = Math.abs(p.vx) * bounce; }
          if (p.x > x1) { p.x = x1; p.vx = -Math.abs(p.vx) * bounce; }
          if (p.y < y0) { p.y = y0; p.vy = Math.abs(p.vy) * bounce; }
          if (p.y > y1) { p.y = y1; p.vy = -Math.abs(p.vy) * bounce; }
        }
      },
      draw: function (g) {
        drawTank(g, tank, { lid: true });
        var c = state === 'solid' ? '#7dd3fc' : state === 'gas' ? '#c4b5fd' : '#3b82f6';
        if (state === 'solid') {
          g.strokeStyle = 'rgba(165,243,252,0.35)';
          g.lineWidth = 1.5;
          g.beginPath();
          var byHome = [];
          P.forEach(function (p) { byHome[p.home] = p; });
          for (var i = 0; i < homes.length; i++) {
            var p = byHome[i]; if (!p) continue;
            var hm = homes[i];
            if (hm.col < COLS - 1 && byHome[i + 1]) { g.moveTo(p.x, p.y); g.lineTo(byHome[i + 1].x, byHome[i + 1].y); }
            if (hm.row < ROWS - 1 && byHome[i + COLS]) { g.moveTo(p.x, p.y); g.lineTo(byHome[i + COLS].x, byHome[i + COLS].y); }
          }
          g.stroke();
        }
        var spr = sprite(c, r, dpr);
        P.forEach(function (p) { dot(g, spr, p.x, p.y, r); });
      }
    };
  }

  /* ---- diffusion ---- */
  function modeDiffusion(A) {
    var NW = 80, ND = 60;
    var tank = null, W = 0, H = 0, dpr = 1, r = 5, hot = false;
    var water = [], dye = [], elapsed = 0, mixed = 0, mixTick = 0, marks = {}, dropped = false;
    A.cv.setAttribute('aria-label', 'Ink particles spreading among water particles in a beaker.');
    var dropBtn = h('button', { type: 'button', class: 'l-btn l-btn-p' }, [icon('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'), 'Add a drop of ink']);
    var tsel = seg(A.life, A.sh, ['Cold water', 'Hot water'], function (i) {
      hot = i === 1;
      A.sh.addObs((hot ? 'Switched to hot water: the particles move faster.' : 'Switched to cold water: the particles move more slowly.'));
      drop(true);
    }, 0);
    var meterBar = h('i');
    var meter = h('div', { class: 'l-meter', 'aria-hidden': 'true' }, meterBar);
    add(A.ctrls, [h('div', { class: 'l-row' }, [dropBtn, tsel]), h('div', { class: 'l-meterrow' }, [h('span', { class: 'l-lbl', text: 'Ink spread' }), meter])]);
    A.life.on(dropBtn, 'click', function () { A.sh.sfx('click'); drop(false); });

    function sOf() { var w = tank.x1 - tank.x0; return (hot ? 0.0686 : 0.043) * w; }
    function drop(silent) {
      var cx = (tank.x0 + tank.x1) / 2, cy = tank.y0 + (tank.y1 - tank.y0) * 0.2;
      dye.forEach(function (p) { p.x = cx + gauss() * r * 1.4; p.y = cy + gauss() * r * 1.4; p.vx = 0; p.vy = 0; });
      elapsed = 0; marks = {}; mixed = 0; dropped = true;
      if (!silent) A.sh.addObs('A drop of ink was added to ' + (hot ? 'hot' : 'cold') + ' water.', true);
      else A.sh.addObs('A fresh drop of ink was added to ' + (hot ? 'hot' : 'cold') + ' water.', true);
    }
    function measure() {
      var n = dye.length, mx = 0, my = 0, i;
      for (i = 0; i < n; i++) { mx += dye[i].x; my += dye[i].y; }
      mx /= n; my /= n;
      var vx = 0, vy = 0;
      for (i = 0; i < n; i++) { vx += (dye[i].x - mx) * (dye[i].x - mx); vy += (dye[i].y - my) * (dye[i].y - my); }
      vx /= n; vy /= n;
      var w = tank.x1 - tank.x0, hh = tank.y1 - tank.y0;
      return clamp(Math.sqrt((vx + vy) / ((w * w + hh * hh) / 12)), 0, 1);
    }
    function hud() {
      A.hud(A.hudL, hot ? 'Hot water' : 'Cold water', hot ? 'Particles move fast' : 'Particles move slowly');
      A.hud(A.hudR, Math.min(100, Math.round(mixed * 100 / 0.92)) + '% spread', dropped ? Math.floor(elapsed) + ' s since the drop' : 'Add a drop to start');
    }
    function walk(p, sgm, dt) {
      var tau = 0.6;
      p.vx += (-p.vx / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sgm;
      p.vy += (-p.vy / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sgm;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < tank.x0 + 3) { p.x = tank.x0 + 3; p.vx = Math.abs(p.vx); }
      if (p.x > tank.x1 - 3) { p.x = tank.x1 - 3; p.vx = -Math.abs(p.vx); }
      if (p.y < tank.y0 + 3) { p.y = tank.y0 + 3; p.vy = Math.abs(p.vy); }
      if (p.y > tank.y1 - 3) { p.y = tank.y1 - 3; p.vy = -Math.abs(p.vy); }
    }
    return {
      resize: function (w, hh, ow, oh, d) {
        var old = tank; W = w; H = hh; dpr = d;
        r = clamp(Math.min(W, H * 1.5) / 80, 3, 6);
        tank = { x0: W * 0.08, x1: W * 0.92, y0: H * 0.2, y1: H * 0.92 };
        if (!water.length) {
          for (var i = 0; i < NW; i++) water.push({ x: rand(tank.x0, tank.x1), y: rand(tank.y0, tank.y1), vx: 0, vy: 0 });
          for (var j = 0; j < ND; j++) dye.push({ x: 0, y: 0, vx: 0, vy: 0 });
          var cx = (tank.x0 + tank.x1) / 2, cy = tank.y0 + (tank.y1 - tank.y0) * 0.2;
          dye.forEach(function (p) { p.x = cx + gauss() * r * 1.4; p.y = cy + gauss() * r * 1.4; });
          mixed = measure();
          hud();
        } else { remap(water, old, tank); remap(dye, old, tank); }
      },
      step: function (dt) {
        var sg = sOf();
        water.forEach(function (p) { walk(p, sg, dt); });
        if (dropped) dye.forEach(function (p) { walk(p, sg, dt); });
        if (dropped) elapsed += dt;
        mixTick += dt;
        if (mixTick > 0.25) {
          mixTick = 0;
          mixed = measure();
          var pct = Math.min(100, Math.round(mixed * 100 / 0.92));
          meterBar.style.width = pct + '%';
          if (dropped && pct >= 50 && !marks.h) { marks.h = 1; A.sh.addObs((hot ? 'Hot' : 'Cold') + ' water: the ink is about half spread after ' + Math.round(elapsed) + ' s.'); }
          if (dropped && pct >= 90 && !marks.f) { marks.f = 1; A.sh.addObs((hot ? 'Hot' : 'Cold') + ' water: the ink has spread almost evenly after ' + Math.round(elapsed) + ' s.'); A.sh.sfx('tick'); }
          hud();
        }
      },
      draw: function (g) {
        drawTank(g, tank, { water: tank.y0 - 2, waterTop: hot ? 'rgba(251,146,60,0.14)' : 'rgba(96,165,250,0.16)', waterBot: hot ? 'rgba(239,68,68,0.18)' : 'rgba(37,99,235,0.26)' });
        var halo = sprite('#c026d3', r * 3.2, dpr);
        g.globalAlpha = dropped ? 0.14 : 0.18;
        dye.forEach(function (p) { dot(g, halo, p.x, p.y, r * 3.2); });
        g.globalAlpha = 0.75;
        var ws = sprite(hot ? '#93c5fd' : '#60a5fa', r * 0.8, dpr);
        water.forEach(function (p) { dot(g, ws, p.x, p.y, r * 0.8); });
        g.globalAlpha = 1;
        var ds = sprite('#c026d3', r, dpr);
        dye.forEach(function (p) { dot(g, ds, p.x, p.y, r); });
      }
    };
  }

  /* ---- dissolving sugar ---- */
  function modeDissolve(A) {
    var NW = 70, PER = 10, CAP_COLD = 40, CAP_WARM = 70, MAXSP = 10;
    var tank = null, W = 0, H = 0, dpr = 1, r = 5, rs = 4, warm = false, spoons = 0;
    var water = [], sugar = [], heapList = [], waterTop = 0, satLogged = false;
    A.cv.setAttribute('aria-label', 'Sugar particles dissolving among water particles in a beaker.');
    var addBtn = h('button', { type: 'button', class: 'l-btn l-btn-p' }, [icon('<path d="M4 14c0 3 3.6 5 8 5s8-2 8-5H4z"/><path d="M20 14l2-9"/>'), 'Add a spoon of sugar']);
    var warmBtn = h('button', { type: 'button', class: 'l-btn', 'aria-pressed': 'false', text: 'Warm water: off' });
    var resetBtn = h('button', { type: 'button', class: 'l-btn' }, [icon(IC.redo), 'Fresh water']);
    add(A.ctrls, [h('div', { class: 'l-row' }, [addBtn, warmBtn, resetBtn])]);

    function cap() { return warm ? CAP_WARM : CAP_COLD; }
    function disCount() { return sugar.filter(function (p) { return p.fate === 'dis'; }).length; }
    function heapBase() { return Math.max(5, Math.floor((tank.x1 - tank.x0) * 0.3 / (rs * 2.1))); }
    function slotPos(i) {
      var row = 0, n = heapBase();
      while (i >= n) { i -= n; row++; n = Math.max(1, heapBase() - row * 2); }
      var o = i % 2 ? -(i + 1) / 2 : i / 2;
      var cx = (tank.x0 + tank.x1) / 2 + ((n % 2) ? 0 : rs * 1.15);
      return { x: cx + o * rs * 2.1, y: tank.y1 - rs - 3 - row * rs * 1.85 };
    }
    function hud() {
      var d = Math.round(disCount() / PER), sat = disCount() >= cap();
      A.hud(A.hudL, warm ? 'Warm water' : 'Cold water', 'Can dissolve up to ' + (cap() / PER) + ' spoons');
      A.hud(A.hudR, 'Spoons added: ' + spoons, sat ? 'Saturated: ' + d + ' spoons dissolved' : d + ' spoons dissolved');
      addBtn.disabled = spoons >= MAXSP;
    }
    A.life.on(addBtn, 'click', function () {
      if (spoons >= MAXSP) return;
      spoons++;
      A.sh.sfx('click');
      var room = Math.max(0, cap() - disCount());
      var dis = Math.min(room, PER);
      var cx = (tank.x0 + tank.x1) / 2 + rand(-1, 1) * (tank.x1 - tank.x0) * 0.12;
      for (var i = 0; i < PER; i++) {
        var p = { x: cx + gauss() * rs * 1.6, y: tank.y0 - 30 + gauss() * rs, vx: gauss() * 8, vy: rand(20, 60), a: Math.random() * 3, va: rand(-1, 1), st: 'fall' };
        if (i < dis) p.fate = 'dis';
        else { p.fate = 'heap'; p.slot = heapList.length; heapList.push(p); }
        sugar.push(p);
      }
      if (dis === PER) {
        var full = disCount() >= cap();
        A.sh.addObs('Spoon ' + spoons + ': the sugar disappeared. Its particles spread out between the water particles.' + (full ? ' The solution is now saturated.' : ''), true);
      } else if (dis > 0) {
        A.sh.addObs('Spoon ' + spoons + ': only part of the sugar dissolved. The solution is now saturated and the rest stays at the bottom.', true);
      } else {
        A.sh.addObs('Spoon ' + spoons + ': the solution is saturated, so this sugar does not dissolve. It settles at the bottom.', true);
        if (!satLogged) { satLogged = true; A.sh.sfx('tick'); }
      }
      hud();
    });
    A.life.on(warmBtn, 'click', function () {
      warm = !warm;
      warmBtn.setAttribute('aria-pressed', warm ? 'true' : 'false');
      warmBtn.textContent = warm ? 'Warm water: on' : 'Warm water: off';
      A.sh.sfx('click');
      if (warm) {
        var k = Math.min(heapList.length, cap() - disCount());
        for (var i = 0; i < k; i++) {
          var p = heapList.pop();
          p.fate = 'dis'; p.st = 'dis'; p.age = 0; p.vx = gauss() * 30; p.vy = rand(-60, -20);
        }
        A.sh.addObs(k > 0
          ? 'Warm water: ' + Math.round(k / PER * 10) / 10 + ' more spoons of sugar dissolved from the bottom. Warm water can dissolve more sugar.'
          : 'Warm water: it can now dissolve up to ' + (CAP_WARM / PER) + ' spoons of sugar.', true);
      } else {
        var ex = disCount() - cap(), moved = 0;
        if (ex > 0) {
          for (var j = sugar.length - 1; j >= 0 && moved < ex; j--) {
            var q = sugar[j];
            if (q.fate !== 'dis') continue;
            q.fate = 'heap'; q.st = 'sink'; q.slot = heapList.length; heapList.push(q); moved++;
          }
        }
        A.sh.addObs(moved > 0
          ? 'Cooled down: cold water holds only ' + (CAP_COLD / PER) + ' spoons, so some sugar came out of the solution and settled at the bottom.'
          : 'Cooled down: cold water can dissolve up to ' + (CAP_COLD / PER) + ' spoons of sugar.', true);
      }
      hud();
    });
    A.life.on(resetBtn, 'click', function () {
      sugar = []; heapList = []; spoons = 0; satLogged = false;
      A.sh.sfx('click');
      A.sh.addObs('Fresh water: the beaker was emptied and refilled.', true);
      hud();
    });

    function walk(p, sgm, dt, top) {
      var tau = 0.6;
      p.vx += (-p.vx / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sgm;
      p.vy += (-p.vy / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sgm;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < tank.x0 + 4) { p.x = tank.x0 + 4; p.vx = Math.abs(p.vx); }
      if (p.x > tank.x1 - 4) { p.x = tank.x1 - 4; p.vx = -Math.abs(p.vx); }
      if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); }
      if (p.y > tank.y1 - 4) { p.y = tank.y1 - 4; p.vy = -Math.abs(p.vy); }
    }
    function relayoutHeap() { heapList.forEach(function (p, i) { p.slot = i; }); }
    return {
      resize: function (w, hh, ow, oh, d) {
        var old = tank; W = w; H = hh; dpr = d;
        r = clamp(Math.min(W, H * 1.5) / 80, 3, 6); rs = r * 0.95;
        tank = { x0: W * 0.12, x1: W * 0.88, y0: H * 0.18, y1: H * 0.93 };
        waterTop = tank.y0 + (tank.y1 - tank.y0) * 0.12;
        if (!water.length) {
          for (var i = 0; i < NW; i++) water.push({ x: rand(tank.x0, tank.x1), y: rand(waterTop, tank.y1), vx: 0, vy: 0 });
          hud();
        } else { remap(water, old, tank); remap(sugar, old, tank); }
      },
      step: function (dt) {
        var sg = 0.05 * (tank.x1 - tank.x0) * (warm ? 1.45 : 1);
        var top = waterTop + 4;
        water.forEach(function (p) { walk(p, sg, dt, top); });
        relayoutHeap();
        sugar.forEach(function (p) {
          if (p.st === 'fall') {
            p.vy += 600 * dt;
            p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt * 3;
            if (p.y > waterTop + rs) {
              if (p.fate === 'dis') { p.st = 'dis'; p.age = 0; p.vx = gauss() * 70; p.vy = gauss() * 40 + 60; }
              else { p.st = 'sink'; }
            }
          } else if (p.st === 'dis') {
            p.age = (p.age || 0) + dt;
            walk(p, sg * (p.age < 3 ? 2.4 : 0.9), dt, top);
            p.a += p.va * dt;
          } else {
            var sp = slotPos(p.slot);
            var k = Math.min(1, dt * 2.2);
            p.x += (sp.x - p.x) * k; p.y += (sp.y - p.y) * k;
            p.a += (0.2 - p.a) * k;
            if (Math.abs(sp.x - p.x) < 0.5 && Math.abs(sp.y - p.y) < 0.5) p.st = 'heap';
          }
        });
      },
      draw: function (g) {
        drawTank(g, tank, { water: waterTop, waterTop: warm ? 'rgba(251,146,60,0.14)' : 'rgba(96,165,250,0.16)', waterBot: warm ? 'rgba(239,68,68,0.16)' : 'rgba(37,99,235,0.26)' });
        g.globalAlpha = 0.8;
        var ws = sprite(warm ? '#93c5fd' : '#60a5fa', r * 0.85, dpr);
        water.forEach(function (p) { dot(g, ws, p.x, p.y, r * 0.85); });
        g.globalAlpha = 1;
        g.lineWidth = 1;
        sugar.forEach(function (p) {
          g.save();
          g.translate(p.x, p.y); g.rotate(p.a);
          var sz = rs * (p.st === 'dis' ? 1.15 : 1.7);
          g.fillStyle = p.st === 'dis' ? '#fef3c7' : '#f8fafc';
          g.strokeStyle = 'rgba(148,163,184,0.9)';
          g.beginPath();
          if (g.roundRect) g.roundRect(-sz / 2, -sz / 2, sz, sz, 2); else g.rect(-sz / 2, -sz / 2, sz, sz);
          g.fill(); g.stroke();
          g.restore();
        });
      }
    };
  }

  /* ---- convection and sea breeze ---- */
  function modeConvection(A) {
    var N = 120;
    var view = 0, heat = false, day = true, f = 0, heatTime = 0, loopLogged = false;
    var W = 0, H = 0, dpr = 1, r = 4, pan = null, P = [], air = [], stars = [];
    A.cv.setAttribute('aria-label', 'Water particles in a heated pan showing convection, and a sea breeze view.');
    var vsel = seg(A.life, A.sh, ['Heated pan', 'Sea breeze'], function (i) { view = i; sync(); }, 0);
    var heatBtn = h('button', { type: 'button', class: 'l-btn l-btn-p', 'aria-pressed': 'false' }, [icon('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2-6 1 1.5 2 2 3 2-0.5-2 0-4 0-6z"/>'), h('span', { text: 'Heat on' })]);
    var dsel = seg(A.life, A.sh, ['Day', 'Night'], function (i) {
      day = i === 0;
      A.sh.addObs(day
        ? 'Day: land heats up faster than the sea. Warm air rises over the land and cool air from the sea moves in. This is a sea breeze.'
        : 'Night: land cools faster than the sea. Warm air rises over the sea and cool air from the land moves out. This is a land breeze.', true);
      sync();
    }, 0);
    var panRow = h('div', { class: 'l-row' }, [heatBtn]);
    var seaRow = h('div', { class: 'l-row', hidden: true }, [dsel]);
    add(A.ctrls, [h('div', { class: 'l-row' }, [vsel]), panRow, seaRow]);
    A.life.on(heatBtn, 'click', function () {
      heat = !heat;
      heatBtn.setAttribute('aria-pressed', heat ? 'true' : 'false');
      heatBtn.lastChild.textContent = heat ? 'Heat off' : 'Heat on';
      A.sh.sfx(heat ? 'whoosh' : 'click');
      A.sh.addObs(heat
        ? 'Heat on: water at the bottom, over the flame, gets warm. Warm water is lighter, so it rises in the middle.'
        : 'Heat off: the water slowly cools and the circulation slows down and stops.', true);
      sync();
    });
    var seaLogged = false;
    function sync() {
      panRow.hidden = view !== 0; seaRow.hidden = view !== 1;
      if (view === 1 && !seaLogged) {
        seaLogged = true;
        A.sh.addObs('Sea breeze view: on a sunny day the land gets hot faster than the sea, so warm air rises over the land and cooler sea air flows in to take its place.', true);
      }
      if (view === 0) A.hud(A.hudL, heat ? 'Heating' : 'Heat off', heat ? 'Warm water rises, cool water sinks' : 'Switch the heat on');
      else A.hud(A.hudL, day ? 'Day: sea breeze' : 'Night: land breeze', day ? 'Cool air moves from sea to land' : 'Cool air moves from land to sea');
      A.hud(A.hudR, view === 0 ? 'Heated pan' : 'Coast', view === 0 ? 'red = warm, blue = cool' : 'red = warm air, blue = cool air');
    }
    function layout() {
      r = clamp(Math.min(W, H * 1.5) / 95, 2.8, 5);
      pan = { x0: W * 0.1, x1: W * 0.86, y0: H * 0.24, y1: H * 0.76 };
    }
    function field(p) {
      var Wd = pan.x1 - pan.x0, Hd = pan.y1 - pan.y0;
      var X = (p.x - pan.x0) / Wd, Y = (p.y - pan.y0) / Hd;
      var U = 0.13 * Wd;
      var Aa = U * Wd / (2 * Math.PI);
      return [
        -Aa * Math.PI / Hd * Math.sin(2 * Math.PI * X) * Math.cos(Math.PI * Y),
        Aa * 2 * Math.PI / Wd * Math.cos(2 * Math.PI * X) * Math.sin(Math.PI * Y)
      ];
    }
    function drawFlame(g, cx, y, t, scale) {
      for (var k = -1; k <= 1; k++) {
        var x = cx + k * 26 * scale, fl = 1 + Math.sin(t * 13 + k * 2) * 0.12 + Math.sin(t * 23 + k) * 0.06;
        var hh = 30 * scale * fl * (k === 0 ? 1.15 : 0.9);
        var gr = g.createLinearGradient(0, y, 0, y - hh);
        gr.addColorStop(0, 'rgba(37,99,235,0.95)');
        gr.addColorStop(0.55, 'rgba(96,165,250,0.85)');
        gr.addColorStop(1, 'rgba(249,168,212,0.1)');
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(x - 9 * scale, y);
        g.quadraticCurveTo(x - 10 * scale, y - hh * 0.5, x, y - hh);
        g.quadraticCurveTo(x + 10 * scale, y - hh * 0.5, x + 9 * scale, y);
        g.closePath();
        g.fill();
      }
    }
    function arrowHead(g, x, y, ang, sz) {
      g.save(); g.translate(x, y); g.rotate(ang);
      g.beginPath(); g.moveTo(sz, 0); g.lineTo(-sz * 0.7, -sz * 0.7); g.lineTo(-sz * 0.7, sz * 0.7); g.closePath(); g.fill();
      g.restore();
    }
    function drawPan(g, t) {
      var x0 = pan.x0, x1 = pan.x1, y0 = pan.y0, y1 = pan.y1;
      /* burner */
      var cx = (x0 + x1) / 2, sc = clamp(W / 520, 0.6, 1.2);
      g.fillStyle = '#334155';
      g.fillRect(cx - 60 * sc, H * 0.93, 120 * sc, H * 0.05);
      g.fillStyle = '#475569';
      g.fillRect(cx - 44 * sc, y1 + 22, 88 * sc, H * 0.93 - y1 - 22);
      if (f > 0.05 || heat) { g.globalAlpha = heat ? 1 : f; drawFlame(g, cx, y1 + 22, t, sc); g.globalAlpha = 1; }
      /* water */
      var gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, 'rgba(96,165,250,0.18)');
      gr.addColorStop(1, heat ? 'rgba(239,68,68,0.22)' : 'rgba(37,99,235,0.28)');
      g.fillStyle = gr;
      g.fillRect(x0, y0 + 6, x1 - x0, y1 - y0 - 6);
      g.strokeStyle = 'rgba(219,234,254,0.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x0, y0 + 6); g.lineTo(x1, y0 + 6); g.stroke();
      /* pan body */
      g.strokeStyle = '#cbd5e1'; g.lineWidth = 6; g.lineJoin = 'round'; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x0 - 4, y0 - 10); g.lineTo(x0 - 4, y1 + 4); g.lineTo(x1 + 4, y1 + 4); g.lineTo(x1 + 4, y0 - 10); g.stroke();
      g.strokeStyle = '#64748b'; g.lineWidth = 10;
      g.beginPath(); g.moveTo(x1 + 8, y0 + 4); g.lineTo(Math.min(W - 6, x1 + 0.12 * W), y0 - 4); g.stroke();
      if (heat) { g.fillStyle = 'rgba(251,146,60,0.55)'; g.fillRect(cx - 50 * sc, y1 + 1, 100 * sc, 5); }
    }
    function drawSea(g, t) {
      var yG = H * 0.78, mid = W * 0.5;
      var sky = g.createLinearGradient(0, 0, 0, yG);
      if (day) { sky.addColorStop(0, '#1e3a8a'); sky.addColorStop(1, '#60a5fa'); }
      else { sky.addColorStop(0, '#020617'); sky.addColorStop(1, '#1e1b4b'); }
      g.fillStyle = sky; g.fillRect(0, 0, W, yG);
      if (!day) { g.fillStyle = 'rgba(255,255,255,0.8)'; stars.forEach(function (st) { g.fillRect(st[0] * W, st[1] * yG * 0.7, 1.6, 1.6); }); }
      var sx = day ? W * 0.16 : W * 0.84, sy = H * 0.14, sr = clamp(W / 26, 12, 24);
      if (day) {
        var sg = g.createRadialGradient(sx, sy, 2, sx, sy, sr * 3);
        sg.addColorStop(0, 'rgba(254,240,138,0.9)'); sg.addColorStop(1, 'rgba(254,240,138,0)');
        g.fillStyle = sg; g.beginPath(); g.arc(sx, sy, sr * 3, 0, 7); g.fill();
        g.fillStyle = '#fde047'; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
      } else {
        g.fillStyle = '#e2e8f0'; g.beginPath(); g.arc(sx, sy, sr * 0.8, 0, 7); g.fill();
        g.fillStyle = '#1e1b4b'; g.beginPath(); g.arc(sx + sr * 0.35, sy - sr * 0.15, sr * 0.7, 0, 7); g.fill();
      }
      /* sea */
      var sea = g.createLinearGradient(0, yG, 0, H);
      sea.addColorStop(0, day ? '#2563eb' : '#1e3a8a'); sea.addColorStop(1, day ? '#1e3a8a' : '#0b1238');
      g.fillStyle = sea; g.fillRect(mid, yG, W - mid, H - yG);
      g.strokeStyle = 'rgba(219,234,254,0.45)'; g.lineWidth = 1.5;
      for (var wv = 0; wv < 3; wv++) {
        g.beginPath();
        for (var x = mid + 6; x < W; x += 6) {
          var y = yG + 8 + wv * 9 + Math.sin(x * 0.06 + t * 2 + wv) * 2;
          if (x === mid + 6) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.stroke();
      }
      /* land */
      g.fillStyle = day ? '#a16207' : '#57350a';
      g.beginPath(); g.moveTo(0, yG - 8); g.lineTo(mid - 10, yG - 8); g.quadraticCurveTo(mid, yG - 2, mid + 14, yG + 6); g.lineTo(mid + 14, H); g.lineTo(0, H); g.closePath(); g.fill();
      g.fillStyle = day ? '#16a34a' : '#14532d';
      g.fillRect(0, yG - 12, mid - 8, 6);
      if (day) { g.fillStyle = 'rgba(251,146,60,0.25)'; g.fillRect(0, yG - 30, mid - 10, 18); }
      else { g.fillStyle = 'rgba(251,146,60,0.18)'; g.fillRect(mid + 14, yG - 26, W - mid - 14, 18); }
      g.font = '600 15px Inter, system-ui, sans-serif';
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.fillText('Land', mid * 0.5, H - 12);
      g.fillText('Sea', mid + (W - mid) * 0.5, H - 12);
      /* loop of air */
      var cx = W * 0.5, cy = H * 0.47, rx = W * 0.33, ry = H * 0.22;
      g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 2; g.setLineDash([6, 8]);
      g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      g.fillStyle = 'rgba(255,255,255,0.85)';
      var dir = day ? 1 : -1;
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach(function (th) {
        var x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th);
        var tx = -rx * Math.sin(th) * dir, ty = ry * Math.cos(th) * dir;
        arrowHead(g, x, y, Math.atan2(ty, tx), 9);
      });
      air.forEach(function (a) {
        var x = cx + rx * a.k * Math.cos(a.th), y = cy + ry * a.k * Math.sin(a.th);
        var warmth = clamp((day ? -Math.cos(a.th) : Math.cos(a.th)) * 0.6 + 0.5 - Math.sin(a.th) * 0.25, 0, 1);
        var c = rgbStr(mixRgb([96, 165, 250], [248, 113, 113], warmth));
        dot(g, sprite(rgbToHexLocal(c), r * 1.2, dpr), x, y, r * 1.2);
      });
    }
    function rgbToHexLocal(rgb) {
      var m = rgb.match(/\d+/g) || [0, 0, 0];
      return '#' + m.slice(0, 3).map(function (v) { var x = (+v).toString(16); return x.length < 2 ? '0' + x : x; }).join('');
    }
    function colorFor(t) { return rgbToHexLocal(rgbStr(mixRgb([59, 130, 246], [239, 68, 68], t))); }
    return {
      resize: function (w, hh, ow, oh, d) {
        var old = pan; W = w; H = hh; dpr = d;
        layout();
        if (!P.length) {
          for (var i = 0; i < N; i++) P.push({ x: rand(pan.x0 + 4, pan.x1 - 4), y: rand(pan.y0 + 10, pan.y1 - 4), vx: 0, vy: 0, t: 0.2 });
          for (var j = 0; j < 40; j++) air.push({ th: j / 40 * Math.PI * 2, k: rand(0.82, 1.14) });
          for (var k = 0; k < 50; k++) stars.push([Math.random(), Math.random()]);
          sync();
        } else remap(P, old, pan);
      },
      step: function (dt) {
        if (view === 1) {
          air.forEach(function (a) { a.th += (day ? 1 : -1) * dt * 0.55; });
          return;
        }
        f += ((heat ? 1 : 0) - f) * (1 - Math.exp(-dt * (heat ? 0.6 : 0.35)));
        if (heat) { heatTime += dt; if (heatTime > 6 && !loopLogged) { loopLogged = true; A.sh.addObs('Cool water at the top moves to the sides and sinks, then flows back to the middle to be heated again. This loop is a convection current.', true); A.sh.sfx('tick'); } }
        var Wd = pan.x1 - pan.x0, Hd = pan.y1 - pan.y0, sg = 0.012 * Wd, tau = 0.5;
        P.forEach(function (p) {
          var fv = field(p);
          p.vx += (-p.vx / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sg;
          p.vy += (-p.vy / tau) * dt + gauss() * Math.sqrt(2 * dt / tau) * sg;
          p.x += (p.vx + fv[0] * f) * dt; p.y += (p.vy + fv[1] * f) * dt;
          if (p.x < pan.x0 + 3) { p.x = pan.x0 + 3; p.vx = Math.abs(p.vx); }
          if (p.x > pan.x1 - 3) { p.x = pan.x1 - 3; p.vx = -Math.abs(p.vx); }
          if (p.y < pan.y0 + 9) { p.y = pan.y0 + 9; p.vy = Math.abs(p.vy); }
          if (p.y > pan.y1 - 3) { p.y = pan.y1 - 3; p.vy = -Math.abs(p.vy); }
          var X = (p.x - pan.x0) / Wd, Y = (p.y - pan.y0) / Hd;
          if (heat && Y > 0.78 && Math.abs(X - 0.5) < 0.17) p.t += 1.5 * dt;
          p.t -= 0.1 * dt;
          if (Y < 0.16) p.t -= 0.55 * dt;
          if (X < 0.12 || X > 0.88) p.t -= 0.3 * dt;
          p.t = clamp(p.t, heat ? 0 : 0.05, 1);
        });
      },
      draw: function (g, t) {
        if (view === 1) { drawSea(g, t); return; }
        drawPan(g, t);
        P.forEach(function (p) { dot(g, sprite(colorFor(Math.round(p.t * 10) / 10), r, dpr), p.x, p.y, r); });
        if (f > 0.1) {
          var Wd = pan.x1 - pan.x0, Hd = pan.y1 - pan.y0;
          g.strokeStyle = 'rgba(255,255,255,' + (0.35 * f).toFixed(2) + ')';
          g.fillStyle = g.strokeStyle;
          g.lineWidth = 2.5;
          [0.25, 0.75].forEach(function (cxr, i) {
            var cx = pan.x0 + Wd * cxr, cy = pan.y0 + Hd * 0.52, rx = Wd * 0.16, ry = Hd * 0.3;
            g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); g.stroke();
            /* left roll turns anticlockwise on screen (up in the middle), right roll clockwise */
            var dir = i === 0 ? -1 : 1;
            [0, Math.PI].forEach(function (th) {
              var x = cx + rx * Math.cos(th), y = cy + ry * Math.sin(th);
              arrowHead(g, x, y, Math.atan2(dir * ry * Math.cos(th), dir * -rx * Math.sin(th)), 8);
            });
          });
        }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* 3. MOON 3D                                                          */
  /* ------------------------------------------------------------------ */
  var threeP = null;
  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threeP) return threeP;
    threeP = new Promise(function (resolve, reject) {
      var sc = document.querySelector('script[data-sd-three]');
      if (!sc) {
        sc = document.createElement('script');
        sc.src = THREE_URL;
        sc.async = true;
        sc.setAttribute('data-sd-three', '1');
        (document.head || document.documentElement).appendChild(sc);
      }
      var to = setTimeout(function () { fail(new Error('timeout')); }, 20000);
      function ok() { clearTimeout(to); if (window.THREE) resolve(window.THREE); else fail(new Error('THREE missing')); }
      function fail(e) {
        clearTimeout(to);
        threeP = null;
        if (sc && sc.parentNode) sc.parentNode.removeChild(sc);
        reject(e);
      }
      sc.addEventListener('load', ok);
      sc.addEventListener('error', function () { fail(new Error('load error')); });
    });
    return threeP;
  }

  function moonLab(el, lab, ctx, life) {
    var sh = Shell(el, lab, ctx, life, 'moon3d');
    var stage = h('div', { class: 'l-stage3d' });
    var cv = h('canvas', { class: 'l-c3d', 'aria-label': '3D model of the Sun, Earth and Moon' });
    var hint = h('div', { class: 'l-hint', text: 'Drag to turn \u00B7 pinch or scroll to zoom \u00B7 not to scale' });
    var toast = h('div', { class: 'l-toast', role: 'status' });
    var lSun = h('div', { class: 'l-lbl3', text: 'Sun' }), lEarth = h('div', { class: 'l-lbl3', text: 'Earth' }), lMoon = h('div', { class: 'l-lbl3', text: 'Moon' });
    var inset = h('div', { class: 'l-inset' }, h('span', { text: 'Seen from India' }));
    var loading = h('div', { class: 'l-loading' }, [h('span', { class: 'l-spin', 'aria-hidden': 'true' }), h('span', { text: 'Loading 3D lab\u2026' })]);
    add(stage, [cv, hint, toast, lSun, lEarth, lMoon, inset, loading]);

    var phName = h('b', { class: 'l-phname', text: 'Full moon' });
    var phSub = h('span', { class: 'l-phsub', text: 'Purnima' });
    var meterI = h('i');
    var phPct = h('span', { class: 'l-phsub', text: 'Lit part seen from Earth: 100%' });
    var dayIn = h('input', { type: 'range', min: 0, max: 29.5, step: 0.1, value: 14.8, class: 'l-range', 'aria-label': 'Day of the Moon cycle' });
    var playTxt = h('span', { text: 'Play the month' });
    var playBtn = h('button', { type: 'button', class: 'l-btn' }, [icon(IC.play), playTxt]);
    var topBtn = h('button', { type: 'button', class: 'l-btn', text: 'Top view' });
    var sideBtn = h('button', { type: 'button', class: 'l-btn', text: 'Side view' });
    var phaseCard = h('div', { class: 'l-card l-phase' }, [
      phName, phSub, h('div', { class: 'l-meter' }, meterI), phPct,
      h('label', { class: 'l-sliderrow' }, [h('span', { class: 'l-lbl', text: 'Day' }), dayIn]),
      h('div', { class: 'l-row' }, [playBtn, topBtn, sideBtn])
    ]);
    var vimg = ctx && ctx.vedyon && typeof ctx.vedyon.img === 'string' ? ctx.vedyon.img : null;
    function cmdBtn(cls, small, big) {
      return h('button', { type: 'button', class: 'l-cmd ' + cls, 'aria-pressed': 'false' }, [
        vimg ? h('img', { src: vimg, alt: '' }) : h('span', { class: 'l-cmdic' }, icon(IC.star)),
        h('span', null, [h('small', { text: small }), h('b', { text: big })])
      ]);
    }
    var mapBtn = cmdBtn('l-c1', 'Reveal', 'Star Map');
    var ringBtn = cmdBtn('l-c2', 'Connect', 'Orbit Ring');
    var goFull = h('button', { type: 'button', class: 'l-btn', text: 'Go to full moon' });
    var goNew = h('button', { type: 'button', class: 'l-btn', text: 'Go to new moon' });
    var normBtn = h('button', { type: 'button', class: 'l-btn', text: 'Normal month' });
    var eclRow = h('div', { class: 'l-row', hidden: true }, [goFull, goNew, normBtn]);
    var cmds = h('div', { class: 'l-cmds' }, [mapBtn, ringBtn]);
    var ctrlWrap = h('div', { class: 'l-moonctrl' }, [phaseCard, h('div', { class: 'l-cmdwrap' }, [cmds, eclRow])]);
    add(sh.main, [stage, ctrlWrap]);
    var check = Checklist(lab.tasks, life, sh, 'Things to try', function (d, n) { if (d === n) sh.finish(); });
    add(sh.side, [check.el, sh.obsCard]);
    [playBtn, topBtn, sideBtn, mapBtn, ringBtn, dayIn].forEach(function (b) { b.disabled = true; });

    var tt = null;
    function say(t) {
      toast.textContent = t;
      toast.classList.add('is-on');
      if (tt) clearTimeout(tt);
      tt = setTimeout(function () { toast.classList.remove('is-on'); }, 6500);
    }
    life.add(function () { if (tt) clearTimeout(tt); });

    var three = null;
    function start() {
      loading.textContent = '';
      add(loading, [h('span', { class: 'l-spin', 'aria-hidden': 'true' }), h('span', { text: 'Loading 3D lab\u2026' })]);
      loadThree().then(function (T) {
        if (life.dead) return;
        try { three = initMoon(T); }
        catch (e) {
          if (window.console) console.error(e);
          showError('The 3D lab could not start on this device (WebGL is not available).', false);
        }
      }, function () {
        if (life.dead) return;
        showError('The 3D lab could not load. Check the internet connection and try again.', true);
      });
    }
    function showError(msg, retry) {
      loading.textContent = '';
      loading.classList.add('is-err');
      add(loading, [icon(IC.warn), h('span', { text: msg })]);
      if (retry) {
        var b = h('button', { type: 'button', class: 'l-btn', text: 'Try again' });
        b.addEventListener('click', function () { loading.classList.remove('is-err'); sh.sfx('click'); start(); });
        loading.appendChild(b);
      }
    }
    life.add(function () { if (three) three(); three = null; });
    start();

    function initMoon(T) {
      var PER = 29.53, R = 9, TILT = 18 * Math.PI / 180;
      var ren = new T.WebGLRenderer({ canvas: cv, antialias: true });
      ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      ren.shadowMap.enabled = true;
      ren.shadowMap.type = T.PCFSoftShadowMap;
      var scene = new T.Scene();
      scene.background = new T.Color(0x02050f);
      var cam = new T.PerspectiveCamera(45, 1, 0.1, 500);
      cam.layers.enable(1);
      var eyeCam = new T.PerspectiveCamera(13, 1, 0.1, 200);
      var seed = 7;
      function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      function tex(w, hh, draw) {
        var c = document.createElement('canvas'); c.width = w; c.height = hh;
        draw(c.getContext('2d'), w, hh);
        return new T.CanvasTexture(c);
      }
      var earthTex = tex(512, 256, function (g, w, hh) {
        g.fillStyle = '#1E4FA8'; g.fillRect(0, 0, w, hh);
        for (var i = 0; i < 46; i++) { g.fillStyle = rnd() < 0.7 ? '#2F8F46' : '#9C7A3C'; g.beginPath(); g.ellipse(rnd() * w, 40 + rnd() * (hh - 80), 10 + rnd() * 38, 6 + rnd() * 22, rnd() * 3, 0, 7); g.fill(); }
        g.fillStyle = '#F1F5F9'; g.fillRect(0, 0, w, 14); g.fillRect(0, hh - 16, w, 16);
        g.globalAlpha = 0.35; g.fillStyle = '#fff';
        for (var j = 0; j < 30; j++) { g.beginPath(); g.ellipse(rnd() * w, rnd() * hh, 20 + rnd() * 40, 3 + rnd() * 5, 0, 0, 7); g.fill(); }
      });
      var moonTex = tex(256, 128, function (g, w, hh) {
        g.fillStyle = '#B9BCC4'; g.fillRect(0, 0, w, hh);
        for (var i = 0; i < 70; i++) { var rr = 2 + rnd() * 9; g.fillStyle = rnd() < 0.5 ? '#8E929C' : '#A3A7B0'; g.beginPath(); g.arc(rnd() * w, rnd() * hh, rr, 0, 7); g.fill(); }
      });
      var glowTex = tex(128, 128, function (g) {
        var r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        r.addColorStop(0, 'rgba(255,240,180,1)'); r.addColorStop(0.35, 'rgba(255,200,80,.55)'); r.addColorStop(1, 'rgba(255,160,40,0)');
        g.fillStyle = r; g.fillRect(0, 0, 128, 128);
      });
      /* stars */
      var sg = new T.BufferGeometry(), sp = [];
      for (var i = 0; i < 1400; i++) { var v0 = new T.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize().multiplyScalar(140 + rnd() * 40); sp.push(v0.x, v0.y, v0.z); }
      sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
      scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xdde6ff, size: 0.6, sizeAttenuation: true })));
      /* sun */
      var sunPos = new T.Vector3(-36, 0, 0);
      var sun = new T.Mesh(new T.SphereGeometry(3.4, 32, 32), new T.MeshBasicMaterial({ color: 0xFFD54A }));
      sun.position.copy(sunPos); sun.layers.set(1); scene.add(sun);
      var glow = new T.Sprite(new T.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
      glow.scale.set(22, 22, 1); glow.position.copy(sunPos); glow.layers.set(1); scene.add(glow);
      var light = new T.DirectionalLight(0xffffff, 1.55);
      light.position.set(-30, 0, 0); light.target.position.set(0, 0, 0); scene.add(light, light.target);
      light.castShadow = true; light.shadow.mapSize.set(2048, 2048);
      light.shadow.camera.left = -13; light.shadow.camera.right = 13; light.shadow.camera.top = 13; light.shadow.camera.bottom = -13;
      light.shadow.camera.near = 1; light.shadow.camera.far = 70;
      light.shadow.bias = -0.0005;
      light.shadow.camera.updateProjectionMatrix();
      scene.add(new T.AmbientLight(0x334477, 0.22));
      /* earth */
      var earthG = new T.Group(); earthG.rotation.z = 23.5 * Math.PI / 180; scene.add(earthG);
      var earth = new T.Mesh(new T.SphereGeometry(2, 48, 48), new T.MeshStandardMaterial({ map: earthTex, roughness: 0.9 }));
      earth.castShadow = earth.receiveShadow = true; earthG.add(earth);
      /* moon orbit */
      var pivot = new T.Group(); scene.add(pivot);
      var ringPts = [];
      for (var k = 0; k <= 128; k++) { var a0 = k / 128 * Math.PI * 2; ringPts.push(new T.Vector3(R * Math.cos(a0), 0, -R * Math.sin(a0))); }
      var ring = new T.Line(new T.BufferGeometry().setFromPoints(ringPts), new T.LineBasicMaterial({ color: 0x5B7BD6, transparent: true, opacity: 0.6 }));
      ring.layers.set(1); pivot.add(ring);
      var moonMat = new T.MeshStandardMaterial({ map: moonTex, roughness: 1, emissive: 0x000000 });
      var moon = new T.Mesh(new T.SphereGeometry(0.62, 40, 40), moonMat);
      moon.castShadow = moon.receiveShadow = true; pivot.add(moon);
      var umbra = new T.Mesh(new T.CylinderGeometry(2, 2, 16, 32, 1, true), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false }));
      umbra.rotation.z = Math.PI / 2; umbra.position.x = 8; umbra.visible = false; umbra.layers.set(1); scene.add(umbra);
      /* ghost moons */
      var PH = [['New moon', 'Amavasya'], ['Waxing crescent', 'Shukla paksha'], ['First quarter', 'Shukla paksha'], ['Waxing gibbous', 'Shukla paksha'], ['Full moon', 'Purnima'], ['Waning gibbous', 'Krishna paksha'], ['Last quarter', 'Krishna paksha'], ['Waning crescent', 'Krishna paksha']];
      var ghosts = [], ghostMat = new T.MeshStandardMaterial({ map: moonTex, roughness: 1 }), ghostGeo = new T.SphereGeometry(0.5, 28, 28);
      for (var gk = 0; gk < 8; gk++) {
        var m = new T.Mesh(ghostGeo, ghostMat);
        var ga = Math.PI + gk * Math.PI / 4;
        m.position.set(R * Math.cos(ga), 0, -R * Math.sin(ga)); m.visible = false; m.layers.set(1); pivot.add(m); ghosts.push(m);
      }
      var gl = [];
      for (var gi = 0; gi < 8; gi++) { var d = h('div', { class: 'l-lbl3 l-small', text: PH[gi][0] }); d.style.display = 'none'; stage.appendChild(d); gl.push(d); }

      /* camera control */
      var th = 0.9, phi = 1.05, rad = 30, tgt = { th: th, phi: phi, rad: rad };
      function setView(a, b, c) { tgt = { th: a, phi: b, rad: c }; }
      var ptrs = {}, pinch = 0;
      function pcount() { return Object.keys(ptrs).length; }
      life.on(stage, 'pointerdown', function (e) {
        if (e.target.closest && e.target.closest('button')) return;
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        if (pcount() === 2) pinch = 0;
      });
      life.on(stage, 'pointermove', function (e) {
        var p = ptrs[e.pointerId]; if (!p) return;
        if (pcount() >= 2) {
          p.x = e.clientX; p.y = e.clientY;
          var ids = Object.keys(ptrs), a = ptrs[ids[0]], b = ptrs[ids[1]];
          var dd = Math.hypot(a.x - b.x, a.y - b.y);
          if (pinch) tgt.rad = clamp(tgt.rad * pinch / dd, 14, 70);
          pinch = dd;
          return;
        }
        tgt.th -= (e.clientX - p.x) * 0.008;
        tgt.phi = clamp(tgt.phi - (e.clientY - p.y) * 0.008, 0.08, Math.PI - 0.08);
        p.x = e.clientX; p.y = e.clientY;
      });
      function up(e) { delete ptrs[e.pointerId]; pinch = 0; }
      life.on(stage, 'pointerup', up);
      life.on(stage, 'pointercancel', up);
      life.on(stage, 'lostpointercapture', up);
      life.on(stage, 'wheel', function (e) { e.preventDefault(); tgt.rad = clamp(tgt.rad * (1 + e.deltaY * 0.001), 14, 70); }, { passive: false });

      /* state */
      var day = 14.8, playing = false, mode = 'normal', map = false, lastPhaseLogged = '', logT = null;
      function setTilt(md) {
        mode = md; pivot.rotation.set(0, 0, 0);
        if (md === 'normal') pivot.rotation.z = TILT; else pivot.rotation.x = TILT;
        umbra.visible = md === 'season';
      }
      setTilt('normal');
      function phaseOf(dd) { return PH[Math.round(dd / PER * 8) % 8]; }
      function litOf(dd) { return (1 - Math.cos(2 * Math.PI * dd / PER)) / 2 * 100; }
      function ui() {
        var p = phaseOf(day), lit = litOf(day);
        phName.textContent = p[0];
        phSub.textContent = p[1] + ' \u00B7 day ' + Math.round(day) + ' of about 29.5 \u00B7 ' + (day < PER / 2 ? 'growing (waxing)' : 'shrinking (waning)');
        meterI.style.width = lit.toFixed(0) + '%';
        phPct.textContent = 'Lit part seen from Earth: ' + lit.toFixed(0) + '%';
        dayIn.value = day;
      }
      function logPhase(force) {
        var p = phaseOf(day);
        if (!force && p[0] === lastPhaseLogged) return;
        lastPhaseLogged = p[0];
        sh.addObs('Day ' + Math.round(day) + ': ' + p[0] + ' (' + p[1] + '). About ' + litOf(day).toFixed(0) + '% of the Moon\u2019s face seen from Earth is lit.');
      }
      function schedLog() { if (logT) clearTimeout(logT); logT = setTimeout(function () { logT = null; if (!life.dead) logPhase(false); }, 900); }
      life.add(function () { if (logT) clearTimeout(logT); });
      function setPlaying(pl) {
        playing = pl;
        playTxt.textContent = pl ? 'Pause' : 'Play the month';
        playBtn.replaceChild(icon(pl ? IC.pause : IC.play), playBtn.firstChild);
        playBtn.classList.toggle('is-on', pl);
      }
      life.on(dayIn, 'input', function () { day = +dayIn.value; if (playing) setPlaying(false); ui(); schedLog(); });
      life.on(playBtn, 'click', function () {
        sh.sfx('click');
        setPlaying(!playing);
        if (!playing) logPhase(false);
        else sh.addObs('Playing the month: watch the lit part grow from Amavasya to Purnima and shrink again.');
      });
      life.on(topBtn, 'click', function () { sh.sfx('click'); setView(th, 0.12, 34); });
      life.on(sideBtn, 'click', function () { sh.sfx('click'); setView(1.35, 1.45, 30); });
      life.on(mapBtn, 'click', function () {
        map = !map;
        mapBtn.setAttribute('aria-pressed', map ? 'true' : 'false');
        ghosts.forEach(function (g) { g.visible = map; });
        gl.forEach(function (d) { d.style.display = map ? 'block' : 'none'; });
        sh.sfx(map ? 'whoosh' : 'click');
        if (map) {
          setView(th, 0.12, 36);
          say('Star Map: look from above. Every Moon is lit on the side facing the Sun. Only how much of that lit half faces Earth changes.');
          sh.addObs('Star Map: all eight Moons are half lit, always on the side facing the Sun. The phase depends on how much of the lit half faces Earth.');
        } else say('Star Map off.');
      });
      life.on(ringBtn, 'click', function () {
        setTilt('season'); ringBtn.setAttribute('aria-pressed', 'true');
        eclRow.hidden = false; day = 14.77; setPlaying(false); ui(); setView(1.6, 1.4, 30);
        sh.sfx('whoosh');
        say('Orbit Ring: eclipse season. Sun, Earth and Moon line up. At full moon the Moon enters Earth\u2019s shadow: a lunar eclipse. Try "Go to new moon" for a solar eclipse.');
        sh.addObs('Orbit Ring (eclipse season): the Sun, Earth and Moon line up. At full moon the Moon passes into Earth\u2019s shadow and turns coppery red: a lunar eclipse.');
      });
      life.on(goFull, 'click', function () {
        sh.sfx('click'); day = 14.77; ui();
        var t = mode === 'season' ? 'Lunar eclipse: the Moon dims and turns coppery red, as Earth\u2019s air bends red sunlight into the shadow.' : 'Full moon in a normal month: the Moon passes above Earth\u2019s shadow, so there is no eclipse.';
        say(t); sh.addObs(t);
      });
      life.on(goNew, 'click', function () {
        sh.sfx('click'); day = 0; ui(); setView(-1.5, 1.4, 26);
        var t = mode === 'season' ? 'Solar eclipse: at new moon the Moon\u2019s small shadow falls on Earth. Only people inside it see the Sun covered.' : 'New moon in a normal month: the Moon passes below the Sun\u2013Earth line, so there is no eclipse.';
        say(t); sh.addObs(t);
      });
      life.on(normBtn, 'click', function () {
        sh.sfx('click'); setTilt('normal'); ringBtn.setAttribute('aria-pressed', 'false');
        var t = 'Normal month: the Moon\u2019s orbit is tilted (drawn about 18\u00B0 here, really about 5\u00B0), so at most full moons it misses Earth\u2019s shadow.';
        say(t); sh.addObs(t);
      });

      function size() {
        var w = stage.clientWidth, hh = stage.clientHeight;
        if (!w || !hh) return;
        ren.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix();
      }
      life.observe(stage, size);
      size();
      var v = new T.Vector3(), mw = new T.Vector3(), tmp = new T.Vector3(), lbE = new T.Vector3(0, 2.4, 0), up1 = new T.Vector3(0, 0.9, 0);
      function place(elm, p) {
        v.copy(p).project(cam);
        if (v.z > 1) { elm.style.display = 'none'; return; }
        elm.style.display = 'block';
        elm.style.left = ((v.x + 1) / 2 * stage.clientWidth) + 'px';
        elm.style.top = ((1 - v.y) / 2 * stage.clientHeight) + 'px';
      }
      loading.remove();
      [playBtn, topBtn, sideBtn, mapBtn, ringBtn, dayIn].forEach(function (b) { b.disabled = false; });
      ui();
      var rmv = sh.rm;
      var raf = 0, last = performance.now();
      function frame(t) {
        if (life.dead) return;
        var dt = Math.min((t - last) / 1000, 0.05); last = t;
        if (playing) { day = (day + dt * 2.2) % PER; ui(); }
        var ease = rmv ? 1 : 0.08;
        th += (tgt.th - th) * ease; phi += (tgt.phi - phi) * ease; rad += (tgt.rad - rad) * ease;
        cam.position.set(rad * Math.sin(phi) * Math.cos(th), rad * Math.cos(phi), rad * Math.sin(phi) * Math.sin(th));
        cam.lookAt(0, 0, 0);
        var a = Math.PI + 2 * Math.PI * day / PER;
        moon.position.set(R * Math.cos(a), 0, -R * Math.sin(a)); moon.rotation.y = a + Math.PI / 2;
        earth.rotation.y = 2 * Math.PI * day * 0.25;
        moon.getWorldPosition(mw);
        var inShadow = mw.x > 0 && Math.hypot(mw.y, mw.z) < 2.3;
        moonMat.emissive.setRGB(inShadow ? 0.32 : 0, inShadow ? 0.08 : 0, inShadow ? 0.03 : 0);
        var w = stage.clientWidth, hh = stage.clientHeight;
        if (w && hh) {
          ren.setScissorTest(false); ren.setViewport(0, 0, w, hh); ren.render(scene, cam);
          var dir = tmp.copy(mw).normalize();
          eyeCam.position.copy(dir).multiplyScalar(2.1); eyeCam.up.set(0, 1, 0); eyeCam.lookAt(mw);
          var r = inset.getBoundingClientRect(), sr = stage.getBoundingClientRect(), iw = r.width, ix = r.left - sr.left, iy = sr.bottom - r.bottom;
          if (iw > 4) {
            ren.setScissorTest(true); ren.setScissor(ix, iy, iw, iw); ren.setViewport(ix, iy, iw, iw);
            ren.setClearColor(0x000000); ren.clear(); ren.render(scene, eyeCam); ren.setScissorTest(false);
          }
          place(lSun, sunPos); place(lEarth, lbE); place(lMoon, v.copy(mw).add(up1).clone());
          if (map) ghosts.forEach(function (g, k) { var p = new T.Vector3(); g.getWorldPosition(p); p.y += 0.8; place(gl[k], p); });
        }
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);

      return function dispose() {
        cancelAnimationFrame(raf);
        try {
          scene.traverse(function (o) {
            if (o.geometry) o.geometry.dispose();
            if (o.material) {
              (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (mt) { if (mt.map) mt.map.dispose(); mt.dispose(); });
            }
          });
          if (light.shadow && light.shadow.map) light.shadow.map.dispose();
          ren.dispose();
          if (ren.forceContextLoss) ren.forceContextLoss();
        } catch (e) { /* ignore */ }
      };
    }
  }

  /* ------------------------------------------------------------------ */
  /* 4. CIRCUIT                                                          */
  /* ------------------------------------------------------------------ */
  function matStyle(name) {
    var n = name.toLowerCase();
    if (/graphite|pencil lead|\blead\b/.test(n)) return { fill: '#374151', stroke: '#111827' };
    if (/glass/.test(n)) return { fill: '#bae6fd', stroke: '#7dd3fc', op: 0.6 };
    if (/plastic|ruler|straw|comb|\bpen\b|bottle cap/.test(n)) return { fill: '#60a5fa', stroke: '#1d4ed8' };
    if (/rubber|eraser|\bband\b|balloon/.test(n)) return { fill: '#f472b6', stroke: '#9d174d' };
    if (/wood|stick|pencil|cork|match/.test(n)) return { fill: '#b45309', stroke: '#78350f' };
    if (/paper|card|thread|cloth|cotton|wool|string|leaf/.test(n)) return { fill: '#f1f5f9', stroke: '#94a3b8' };
    if (/steel|iron|copper|alumin|foil|metal|\bkey\b|coin|\bpin\b|nail|spoon|wire|clip|brass|silver|gold|tin\b/.test(n)) return { fill: '#cbd5e1', stroke: '#64748b', shine: true };
    return { fill: '#a78bfa', stroke: '#6d28d9' };
  }

  function circuitLab(el, lab, ctx, life) {
    var sh = Shell(el, lab, ctx, life, 'circuit');
    var id = 'l' + (++UID) + '_';
    var items = (Array.isArray(lab.items) ? lab.items : []).filter(function (x) { return x && x.name; }).map(function (x) { return { name: str(x.name), conductor: !!x.conductor }; });
    var tested = items.map(function () { return false; });

    var stage = h('div', { class: 'l-stage l-circ' });
    var svg = s('svg', { viewBox: '0 0 420 300', class: 'l-svg', role: 'img', 'aria-label': 'Circuit with a cell, a switch, a bulb and a test gap' });
    stage.appendChild(svg);
    var defs = s('defs', null, svg);
    var bg = s('radialGradient', { id: id + 'bulb', cx: 0.5, cy: 0.5, r: 0.5 }, defs);
    s('stop', { offset: 0, 'stop-color': '#fff7cc', 'stop-opacity': 1 }, bg);
    s('stop', { offset: 0.35, 'stop-color': '#fde68a', 'stop-opacity': 0.75 }, bg);
    s('stop', { offset: 1, 'stop-color': '#fbbf24', 'stop-opacity': 0 }, bg);
    var cellG = s('linearGradient', { id: id + 'cell', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    s('stop', { offset: 0, 'stop-color': '#1e293b' }, cellG);
    s('stop', { offset: 0.5, 'stop-color': '#475569' }, cellG);
    s('stop', { offset: 1, 'stop-color': '#0f172a' }, cellG);
    var board = s('linearGradient', { id: id + 'board', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    s('stop', { offset: 0, 'stop-color': '#0f1d52' }, board);
    s('stop', { offset: 1, 'stop-color': '#0a1438' }, board);
    s('rect', { x: 4, y: 4, width: 412, height: 292, rx: 22, fill: 'url(#' + id + 'board)', stroke: '#22306a', 'stroke-width': 2 }, svg);
    var dotsG = s('g', { fill: '#22306a' }, svg);
    for (var gx = 24; gx < 410; gx += 24) for (var gy = 24; gy < 290; gy += 24) s('circle', { cx: gx, cy: gy, r: 1.2 }, dotsG);

    /* wires (segments around components) */
    var WIRE = 'M60,118 L60,80 L196,80 M224,80 L360,80 L360,250 L338,250 M242,250 L172,250 M98,250 L60,250 L60,182';
    s('path', { d: WIRE, stroke: '#0b1238', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    s('path', { d: WIRE, stroke: '#7c8db5', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    s('path', { d: WIRE, stroke: '#c7d2fe', 'stroke-width': 1.4, fill: 'none', opacity: 0.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    var flow = s('path', { class: 'l-flow', d: 'M60,118 L60,80 L196,80 L224,80 L360,80 L360,250 L338,250 L242,250 L172,250 L98,250 L60,250 L60,182', stroke: '#fde047', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '0.1 16' }, svg);

    /* cell */
    s('rect', { x: 52, y: 110, width: 16, height: 9, rx: 2, fill: '#cbd5e1' }, svg);
    s('rect', { x: 38, y: 118, width: 44, height: 66, rx: 9, fill: 'url(#' + id + 'cell)', stroke: '#94a3b8', 'stroke-width': 1.5 }, svg);
    s('rect', { x: 38, y: 118, width: 44, height: 20, rx: 9, fill: '#d97706' }, svg);
    s('rect', { x: 38, y: 130, width: 44, height: 8, fill: '#d97706' }, svg);
    s('text', { x: 60, y: 160, 'font-size': 20, 'font-weight': 800, 'text-anchor': 'middle', fill: '#fbbf24', class: 'l-svgtxt', text: '+' }, svg);
    s('text', { x: 60, y: 180, 'font-size': 20, 'font-weight': 800, 'text-anchor': 'middle', fill: '#94a3b8', class: 'l-svgtxt', text: '\u2212' }, svg);
    s('text', { x: 92, y: 156, 'font-size': 15, fill: '#a6b4da', class: 'l-svgtxt', text: 'Cell' }, svg);

    /* bulb */
    var glowC = s('circle', { class: 'l-bglow', cx: 210, cy: 44, r: 62, fill: 'url(#' + id + 'bulb)' }, svg);
    var rays = s('g', { class: 'l-rays', stroke: '#fde68a', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    for (var ri = 0; ri < 9; ri++) {
      var ang = Math.PI + ri / 8 * Math.PI;
      s('line', { x1: 210 + Math.cos(ang) * 34, y1: 44 + Math.sin(ang) * 34, x2: 210 + Math.cos(ang) * 46, y2: 44 + Math.sin(ang) * 46 }, rays);
    }
    var glass = s('path', { class: 'l-glass', d: 'M199,68 C199,60 186,56 186,40 A24,24 0 1 1 234,40 C234,56 221,60 221,68 Z', fill: '#e0ecff', 'fill-opacity': 0.12, stroke: '#e0ecff', 'stroke-opacity': 0.75, 'stroke-width': 2 }, svg);
    var fil = s('path', { class: 'l-fil', d: 'M203,66 L205,46 Q207,38 210,46 Q213,38 215,46 L217,66', stroke: '#94a3b8', 'stroke-width': 2, fill: 'none', 'stroke-linejoin': 'round' }, svg);
    s('path', { d: 'M192,36 A18,18 0 0 1 202,22', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round', fill: 'none', opacity: 0.45 }, svg);
    s('rect', { x: 196, y: 66, width: 28, height: 18, rx: 3, fill: '#94a3b8' }, svg);
    s('path', { d: 'M196,71 h28 M196,76 h28', stroke: '#475569', 'stroke-width': 1.5 }, svg);
    s('text', { x: 244, y: 30, 'font-size': 15, fill: '#a6b4da', class: 'l-svgtxt', text: 'Bulb' }, svg);

    /* switch */
    s('rect', { x: 92, y: 255, width: 86, height: 12, rx: 5, fill: '#334155', stroke: '#475569' }, svg);
    s('circle', { cx: 104, cy: 250, r: 7, fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2 }, svg);
    s('rect', { x: 160, y: 244, width: 14, height: 12, rx: 3, fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 1.5 }, svg);
    var lever = s('g', { class: 'l-lever' }, svg);
    s('line', { x1: 104, y1: 250, x2: 166, y2: 250, stroke: '#e2e8f0', 'stroke-width': 6, 'stroke-linecap': 'round' }, lever);
    s('circle', { cx: 170, cy: 250, r: 6.5, fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': 1.5 }, lever);
    s('circle', { cx: 104, cy: 250, r: 3, fill: '#475569' }, svg);
    s('text', { x: 135, y: 288, 'font-size': 15, 'text-anchor': 'middle', fill: '#a6b4da', class: 'l-svgtxt', text: 'Switch' }, svg);
    var swHit = s('rect', { x: 86, y: 200, width: 100, height: 76, fill: 'transparent', class: 'l-hit' }, svg);

    /* gap with clips */
    function clipJaw(x, dirn) {
      var g = s('g', null, svg);
      s('path', { d: 'M' + x + ',246 l' + (22 * dirn) + ',-6 l' + (2 * dirn) + ',5 l' + (-6 * dirn) + ',5 l' + (6 * dirn) + ',5 l' + (-2 * dirn) + ',5 l' + (-22 * dirn) + ',-6 Z', fill: '#ef4444', stroke: '#7f1d1d', 'stroke-width': 1.5 }, g);
      s('path', { d: 'M' + (x + 20 * dirn) + ',242 l' + (6 * dirn) + ',4 M' + (x + 20 * dirn) + ',258 l' + (6 * dirn) + ',-4', stroke: '#e2e8f0', 'stroke-width': 2 }, g);
      return g;
    }
    clipJaw(242, 1); clipJaw(338, -1);
    var dropZone = s('rect', { class: 'l-dz', x: 262, y: 224, width: 56, height: 52, rx: 12, fill: '#22d3ee', 'fill-opacity': 0.06, stroke: '#22d3ee', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, svg);
    var itemG = s('g', { class: 'l-item' }, svg);
    s('text', { x: 290, y: 292, 'font-size': 15, 'text-anchor': 'middle', fill: '#a6b4da', class: 'l-svgtxt', text: 'Test gap' }, svg);

    var status = h('p', { class: 'l-status', role: 'status' });
    var swTxt = h('span', { text: 'Open the switch' });
    var swBtn = h('button', { type: 'button', class: 'l-btn' }, [icon(IC.bolt), swTxt]);
    var clearBtn = h('button', { type: 'button', class: 'l-btn', text: 'Empty the gap' });
    var chipsWrap = h('div', { class: 'l-items' });
    var hintP = h('p', { class: 'l-hintp' }, [icon(IC.hand), 'Drag an object into the gap between the clips, or tap it.']);
    add(sh.main, [stage, status, h('div', { class: 'l-row' }, [swBtn, clearBtn]), hintP, chipsWrap]);

    var tasks = (Array.isArray(lab.tasks) ? lab.tasks : []).map(str).filter(Boolean);
    if (tasks.length) {
      sh.side.appendChild(h('section', { class: 'l-card l-try', 'aria-label': 'Things to try' }, [
        h('div', { class: 'l-cardh' }, [icon(IC.list), h('span', { text: 'Things to try' })]),
        h('ul', null, tasks.map(function (t) { return h('li', { text: t }); }))
      ]));
    }
    var prog = h('span', { class: 'l-count', text: '0 / ' + items.length });
    var progBar = h('i');
    sh.side.appendChild(h('section', { class: 'l-card l-tested', 'aria-label': 'Objects tested' }, [
      h('div', { class: 'l-cardh' }, [icon(IC.check), h('span', { text: 'Objects tested' }), prog]),
      h('div', { class: 'l-prog' }, progBar)
    ]));
    sh.side.appendChild(sh.obsCard);

    var closed = true, placed = -1, openLogged = false, emptyLogged = false;
    var chips = items.map(function (it, i) {
      var tag = h('span', { class: 'l-tag', hidden: true });
      var c = h('button', { type: 'button', class: 'l-ichip' }, [h('span', { class: 'l-swatch', style: 'background:' + (matStyle(it.name).fill) }), h('span', { text: it.name }), tag]);
      c._tag = tag;
      chipsWrap.appendChild(c);
      return c;
    });

    function drawItem() {
      while (itemG.firstChild) itemG.removeChild(itemG.firstChild);
      if (placed < 0) { dropZone.classList.remove('is-full'); return; }
      dropZone.classList.add('is-full');
      var it = items[placed], m = matStyle(it.name);
      var g = s('g', { class: sh.rm ? '' : 'l-place' }, itemG);
      s('rect', { x: 250, y: 243, width: 80, height: 14, rx: 7, fill: m.fill, 'fill-opacity': m.op || 1, stroke: m.stroke, 'stroke-width': 1.5 }, g);
      if (m.shine) s('rect', { x: 256, y: 245, width: 60, height: 3, rx: 1.5, fill: '#fff', opacity: 0.6 }, g);
      var nm = it.name.length > 20 ? it.name.slice(0, 19) + '\u2026' : it.name;
      s('rect', { x: 290 - Math.min(150, nm.length * 8.6 + 20) / 2, y: 200, width: Math.min(150, nm.length * 8.6 + 20), height: 26, rx: 13, fill: '#0e1840', stroke: '#22d3ee', 'stroke-width': 1.2 }, g);
      s('text', { x: 290, y: 218, 'font-size': 15, 'font-weight': 700, 'text-anchor': 'middle', fill: '#fff', class: 'l-svgtxt', text: nm }, g);
    }
    function evaluate(fromAction) {
      var it = placed >= 0 ? items[placed] : null;
      var lit = closed && it && it.conductor;
      stage.classList.toggle('is-lit', !!lit);
      stage.classList.toggle('is-open', !closed);
      swTxt.textContent = closed ? 'Open the switch' : 'Close the switch';
      if (!closed) {
        status.textContent = 'Switch open: the circuit is broken, so no current flows. The bulb stays off.';
        if (!openLogged) { openLogged = true; sh.addObs('Switch open: there is a break in the circuit, so no current flows and the bulb does not glow, whatever is in the gap.', true); }
      } else if (!it) {
        status.textContent = 'Switch closed, but the gap is empty, so the circuit is still broken.';
        if (fromAction && !emptyLogged) { emptyLogged = true; sh.addObs('Gap empty: even with the switch closed, the air gap breaks the circuit, so the bulb stays off.', true); }
      } else if (it.conductor) {
        status.textContent = it.name + ' lets current pass. The circuit is complete and the bulb glows.';
      } else {
        status.textContent = it.name + ' does not let current pass. The bulb stays off.';
      }
      if (closed && it && fromAction) {
        if (lit) sh.sfx('right'); else sh.sfx('tick');
        if (!tested[placed]) {
          tested[placed] = true;
          sh.addObs(it.name + ': ' + (it.conductor ? 'conductor (the bulb glows)' : 'insulator (the bulb does not glow)'), true);
          var c = chips[placed];
          c._tag.hidden = false;
          c._tag.textContent = it.conductor ? 'Conductor' : 'Insulator';
          c.classList.add(it.conductor ? 'is-cond' : 'is-ins');
          var d = tested.filter(Boolean).length;
          prog.textContent = d + ' / ' + items.length;
          progBar.style.width = (d / Math.max(1, items.length) * 100) + '%';
          if (d === items.length) sh.finish();
        }
      }
    }
    function place(i) {
      placed = i;
      chips.forEach(function (c, j) { c.classList.toggle('is-in', j === i); });
      drawItem();
      sh.sfx('click');
      evaluate(true);
    }
    function toggleSwitch() { closed = !closed; sh.sfx('click'); evaluate(true); }
    life.on(swBtn, 'click', toggleSwitch);
    life.on(swHit, 'click', toggleSwitch);
    life.on(clearBtn, 'click', function () { placed = -1; chips.forEach(function (c) { c.classList.remove('is-in'); }); drawItem(); sh.sfx('click'); evaluate(true); });

    /* drag or tap */
    var drag = null, suppress = false;
    function overZone(x, y) {
      var r = dropZone.getBoundingClientRect(), pad = 34;
      return x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad;
    }
    chips.forEach(function (c, i) {
      life.on(c, 'pointerdown', function (e) {
        if (e.button != null && e.button !== 0) return;
        drag = { i: i, x0: e.clientX, y0: e.clientY, on: false, ghost: null, pid: e.pointerId, chip: c };
      });
      life.on(c, 'click', function () {
        if (suppress) { suppress = false; return; }
        place(i);
      });
    });
    life.on(window, 'pointermove', function (e) {
      if (!drag || e.pointerId !== drag.pid) return;
      if (!drag.on && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 8) {
        drag.on = true;
        drag.ghost = h('div', { class: 'l-ghost', text: items[drag.i].name });
        document.body.appendChild(drag.ghost);
        stage.classList.add('is-drag');
      }
      if (drag.on) {
        e.preventDefault();
        drag.ghost.style.left = e.clientX + 'px';
        drag.ghost.style.top = e.clientY + 'px';
        dropZone.classList.toggle('is-hover', overZone(e.clientX, e.clientY));
      }
    }, { passive: false });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.pid)) return;
      var d = drag; drag = null;
      if (d.on) {
        suppress = true;
        setTimeout(function () { suppress = false; }, 350);
        if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
        stage.classList.remove('is-drag');
        dropZone.classList.remove('is-hover');
        if (e && e.type === 'pointerup' && overZone(e.clientX, e.clientY)) place(d.i);
      }
    }
    life.on(window, 'pointerup', endDrag);
    life.on(window, 'pointercancel', endDrag);
    life.add(function () { if (drag && drag.ghost && drag.ghost.parentNode) drag.ghost.parentNode.removeChild(drag.ghost); drag = null; });

    evaluate(false);
    if (!items.length) sh.finish();
  }

  /* ------------------------------------------------------------------ */
  /* 5. MODEL                                                            */
  /* ------------------------------------------------------------------ */
  var MODELS = {
    heart: { name: 'VEDYA Human Heart 3D', url: '../3d/heart.html', blurb: 'Turn the heart around, look inside the four chambers and follow the blood vessels.' },
    eye: { name: 'VEDYA Human Eye 3D', url: '../3d/human-eye.html', blurb: 'Rotate the eye, peel back its layers and see how light reaches the retina.' },
    frog: { name: 'VEDYA Frog 3D', url: '../3d/frog.html', blurb: 'Spin the frog, look at its body features and explore how it is built.' }
  };

  function modelArt(kind, uid) {
    var svg = s('svg', { viewBox: '0 0 260 250', class: 'l-modelsvg', 'aria-hidden': 'true' });
    var defs = s('defs', null, svg);
    var ground = s('radialGradient', { id: uid + 'gr', cx: 0.5, cy: 0.5, r: 0.5 }, defs);
    s('stop', { offset: 0, 'stop-color': '#22d3ee', 'stop-opacity': 0.35 }, ground);
    s('stop', { offset: 1, 'stop-color': '#22d3ee', 'stop-opacity': 0 }, ground);
    s('ellipse', { cx: 130, cy: 226, rx: 96, ry: 16, fill: 'url(#' + uid + 'gr)' }, svg);
    s('ellipse', { class: 'l-orbit', cx: 130, cy: 226, rx: 104, ry: 18, fill: 'none', stroke: '#22d3ee', 'stroke-width': 2, 'stroke-dasharray': '8 10', opacity: 0.7 }, svg);
    var g = s('g', { class: 'l-float' }, svg);
    if (kind === 'heart') {
      var hg = s('radialGradient', { id: uid + 'h', cx: 0.38, cy: 0.35, r: 0.75 }, defs);
      s('stop', { offset: 0, 'stop-color': '#f87171' }, hg);
      s('stop', { offset: 0.6, 'stop-color': '#dc2626' }, hg);
      s('stop', { offset: 1, 'stop-color': '#7f1d1d' }, hg);
      s('path', { d: 'M98,40 L98,104', stroke: '#2563eb', 'stroke-width': 18, 'stroke-linecap': 'round', fill: 'none' }, g);
      s('path', { d: 'M140,30 L140,12 M156,26 L158,8 M172,32 L178,16', stroke: '#ef4444', 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' }, g);
      s('path', { d: 'M128,100 C124,60 132,34 156,34 C182,34 192,54 190,84', stroke: '#dc2626', 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none' }, g);
      s('path', { d: 'M128,100 C124,60 132,34 156,34', stroke: '#fca5a5', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none', opacity: 0.5 }, g);
      s('path', { d: 'M140,110 C146,86 166,78 192,90 M168,82 C176,70 190,66 204,72', stroke: '#6366f1', 'stroke-width': 15, 'stroke-linecap': 'round', fill: 'none' }, g);
      s('path', { d: 'M74,116 C62,148 84,196 136,220 C160,206 202,176 204,136 C206,108 184,96 160,104 C146,94 118,90 100,98 C86,104 78,108 74,116 Z', fill: 'url(#' + uid + 'h)', stroke: '#7f1d1d', 'stroke-width': 2 }, g);
      s('path', { d: 'M86,112 C76,126 80,146 98,150 C110,140 110,118 96,108 Z', fill: '#b91c1c', opacity: 0.8 }, g);
      s('path', { d: 'M140,112 C136,140 130,168 138,206', stroke: '#fde68a', 'stroke-width': 3, fill: 'none', opacity: 0.55, 'stroke-linecap': 'round' }, g);
      s('path', { d: 'M138,150 C156,152 172,146 186,134 M136,178 C120,176 104,168 94,156', stroke: '#fde68a', 'stroke-width': 2.2, fill: 'none', opacity: 0.45, 'stroke-linecap': 'round' }, g);
      s('ellipse', { cx: 104, cy: 128, rx: 14, ry: 8, fill: '#fff', opacity: 0.2, transform: 'rotate(-30 104 128)' }, g);
    } else if (kind === 'eye') {
      var eg = s('radialGradient', { id: uid + 'e', cx: 0.42, cy: 0.4, r: 0.65 }, defs);
      s('stop', { offset: 0, 'stop-color': '#ffffff' }, eg);
      s('stop', { offset: 1, 'stop-color': '#cbd5e1' }, eg);
      s('circle', { cx: 142, cy: 112, r: 80, fill: 'url(#' + uid + 'e)', stroke: '#94a3b8', 'stroke-width': 3 }, g);
      s('circle', { cx: 142, cy: 112, r: 72, fill: '#e0f2fe', opacity: 0.75 }, g);
      s('path', { d: 'M168,44 A72,72 0 0 1 168,180', stroke: '#f97316', 'stroke-width': 6, fill: 'none', opacity: 0.85 }, g);
      s('path', { d: 'M214,100 L246,94 L246,132 L214,126 Z', fill: '#fbbf24', stroke: '#b45309', 'stroke-width': 1.5 }, g);
      s('path', { d: 'M74,74 Q44,112 74,150', stroke: '#38bdf8', 'stroke-width': 4, fill: '#7dd3fc', 'fill-opacity': 0.25 }, g);
      s('path', { d: 'M78,76 L78,98 M78,126 L78,148', stroke: '#2563eb', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
      s('ellipse', { cx: 92, cy: 112, rx: 12, ry: 26, fill: '#bae6fd', stroke: '#0ea5e9', 'stroke-width': 2 }, g);
      s('path', { class: 'l-ray', d: 'M8,90 L80,100 L212,113 M8,136 L80,124 L212,113', stroke: '#fde047', 'stroke-width': 2.5, fill: 'none', 'stroke-dasharray': '7 6' }, g);
      s('circle', { cx: 212, cy: 113, r: 4, fill: '#fde047' }, g);
      var lead = s('g', { stroke: '#a6b4da', 'stroke-width': 1.2, opacity: 0.7 }, g);
      s('path', { d: 'M40,48 L62,82 M44,204 L88,136 M210,26 L196,50 M196,208 L228,134' }, lead);
      var lab = s('g', { 'font-size': 14, fill: '#a6b4da', class: 'l-svgtxt' }, g);
      s('text', { x: 10, y: 44, text: 'Cornea' }, lab);
      s('text', { x: 18, y: 220, text: 'Lens' }, lab);
      s('text', { x: 196, y: 20, text: 'Retina' }, lab);
      s('text', { x: 166, y: 224, text: 'Optic nerve' }, lab);
    } else if (kind === 'frog') {
      var fg = s('radialGradient', { id: uid + 'f', cx: 0.4, cy: 0.3, r: 0.8 }, defs);
      s('stop', { offset: 0, 'stop-color': '#4ade80' }, fg);
      s('stop', { offset: 1, 'stop-color': '#15803d' }, fg);
      s('ellipse', { cx: 72, cy: 176, rx: 38, ry: 24, fill: 'url(#' + uid + 'f)', transform: 'rotate(-20 72 176)' }, g);
      s('ellipse', { cx: 188, cy: 176, rx: 38, ry: 24, fill: 'url(#' + uid + 'f)', transform: 'rotate(20 188 176)' }, g);
      s('path', { d: 'M40,208 l-14,8 m14,-8 l-6,12 m6,-12 l4,12 M220,208 l14,8 m-14,-8 l6,12 m-6,-12 l-4,12', stroke: '#15803d', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
      s('ellipse', { cx: 130, cy: 160, rx: 70, ry: 50, fill: 'url(#' + uid + 'f)' }, g);
      s('ellipse', { cx: 130, cy: 176, rx: 44, ry: 30, fill: '#d9f99d' }, g);
      s('path', { d: 'M96,196 l-8,18 m8,-18 l0,20 m0,-20 l8,18 M164,196 l-8,18 m8,-18 l0,20 m0,-20 l8,18', stroke: '#16a34a', 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
      s('ellipse', { cx: 130, cy: 112, rx: 60, ry: 38, fill: 'url(#' + uid + 'f)' }, g);
      [[96, 80], [164, 80]].forEach(function (p) {
        s('circle', { cx: p[0], cy: p[1], r: 19, fill: '#22c55e' }, g);
        s('circle', { cx: p[0], cy: p[1], r: 13, fill: '#fef9c3' }, g);
        s('ellipse', { cx: p[0], cy: p[1] + 1, rx: 8, ry: 4.5, fill: '#0f172a' }, g);
        s('circle', { cx: p[0] - 4, cy: p[1] - 4, r: 2.5, fill: '#fff' }, g);
      });
      s('circle', { cx: 78, cy: 110, r: 8, fill: '#a16207', opacity: 0.7 }, g);
      s('circle', { cx: 182, cy: 110, r: 8, fill: '#a16207', opacity: 0.7 }, g);
      s('path', { d: 'M92,126 Q130,146 168,126', stroke: '#14532d', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, g);
      s('circle', { cx: 122, cy: 104, r: 2.5, fill: '#14532d' }, g);
      s('circle', { cx: 138, cy: 104, r: 2.5, fill: '#14532d' }, g);
      [[104, 150, 7], [158, 148, 6], [130, 134, 5], [70, 168, 6], [190, 170, 6]].forEach(function (p) { s('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[2] * 0.7, fill: '#166534', opacity: 0.7 }, g); });
    } else {
      s('path', { d: 'M130,40 L200,80 L200,160 L130,200 L60,160 L60,80 Z', fill: '#13205a', stroke: '#22d3ee', 'stroke-width': 3 }, g);
      s('path', { d: 'M60,80 L130,120 L200,80 M130,120 L130,200', stroke: '#22d3ee', 'stroke-width': 3, fill: 'none' }, g);
    }
    return svg;
  }

  function modelLab(el, lab, ctx, life) {
    var sh = Shell(el, lab, ctx, life, 'model');
    var M = MODELS[lab.model];
    var uid = 'l' + (++UID) + '_';
    var art = h('div', { class: 'l-modelart' });
    art.appendChild(modelArt(M ? lab.model : 'none', uid));
    art.appendChild(h('span', { class: 'l-badge3d' }, [icon(IC.cube), '3D model']));
    var bodyKids = [
      h('h4', { class: 'l-modelname', text: M ? M.name : 'VEDYA 3D model' }),
      h('p', { class: 'l-modelblurb', text: M ? M.blurb : 'This 3D model is not available yet.' })
    ];
    var link = null;
    if (M) {
      link = h('a', { class: 'l-go l-link', href: M.url, target: '_blank', rel: 'noopener' }, [icon(IC.cube), h('span', { text: 'Open the VEDYA 3D model' }), icon(IC.ext)]);
      bodyKids.push(link);
      bodyKids.push(h('p', { class: 'l-note', text: 'It opens in a new tab. Drag to rotate, pinch or scroll to zoom, then come back here and tick what you found.' }));
    }
    sh.main.appendChild(h('div', { class: 'l-card l-model' }, [art, h('div', { class: 'l-modelbody' }, bodyKids)]));
    var check = Checklist(lab.tasks, life, sh, 'Look for these', function (d, n, i, on, t) {
      if (on) sh.addObs('Found in the model: ' + t, true);
      if (d === n) sh.finish();
    });
    add(sh.side, [check.el, sh.obsCard]);
    var opened = false;
    if (link) life.on(link, 'click', function () {
      sh.sfx('whoosh');
      if (!opened) { opened = true; sh.addObs('Opened the ' + M.name + ' model in a new tab.', true); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* mount                                                               */
  /* ------------------------------------------------------------------ */
  var TYPES = { bench: benchLab, particles: particlesLab, moon3d: moonLab, circuit: circuitLab, model: modelLab };

  function mount(el, lab, ctx) {
    var life = Life();
    if (!el) return { destroy: function () {} };
    lab = lab && typeof lab === 'object' ? lab : {};
    ctx = ctx || {};
    var fn = TYPES[lab.type];
    try {
      if (!fn) {
        el.innerHTML = '';
        el.appendChild(h('div', { class: 'l-lab' }, h('p', { class: 'l-err', text: 'This lab is not available yet.' })));
        life.add(function () { el.innerHTML = ''; });
      } else {
        fn(el, lab, ctx, life);
      }
    } catch (e) {
      if (window.console) console.error(e);
      try {
        el.innerHTML = '';
        el.appendChild(h('div', { class: 'l-lab' }, h('p', { class: 'l-err', text: 'Something went wrong while opening this lab.' })));
      } catch (e2) { /* ignore */ }
    }
    return { destroy: function () { life.destroy(); } };
  }

  window.SDLabs = { mount: mount };
})();
