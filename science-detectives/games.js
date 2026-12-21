/*
  VEDYA Science Detectives - interactive games engine
  window.SDGames = { mount(el, game, ctx) -> { destroy() } }

  Game types: mythfact, sort, match, sequence, rapidfire, oddone, spoterror, battle.
  Plain browser JavaScript, no build step, no external libraries.
  All user text is inserted with textContent (never as HTML).
*/
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Environment and small helpers                                       */
  /* ------------------------------------------------------------------ */

  var RM = false;
  try {
    RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) { RM = false; }

  var NON_WORD;
  try { NON_WORD = new RegExp('[^\\p{L}\\p{N}]', 'gu'); }
  catch (e) { NON_WORD = /[^A-Za-z0-9\u00C0-\u024F\u0370-\u03FF\u0900-\u097F\u2070-\u209F]/g; }

  var idCounter = 0;
  function uid(prefix) {
    idCounter += 1;
    return (prefix || 'g') + idCounter + 'x' + Math.floor(Math.random() * 46656).toString(36);
  }

  function list(v) { return Array.isArray(v) ? v : []; }
  function str(v) { return v == null ? '' : String(v); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function now() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  function isIdentity(order) {
    for (var i = 0; i < order.length; i++) if (order[i] !== i) return false;
    return true;
  }

  /* Shuffle indices 0..n-1 so that (when n > 1) the result is not already in order. */
  function shuffledOrder(n) {
    var o = shuffle(range(n));
    var guard = 0;
    while (n > 1 && isIdentity(o) && guard < 20) { o = shuffle(range(n)); guard++; }
    return o;
  }

  function normWord(s) { return str(s).toLowerCase().replace(NON_WORD, ''); }
  function isWordChar(ch) { return ch.replace(NON_WORD, '') !== ''; }

  /* Split a token like '(metal),' into lead '(', core 'metal', trail '),' */
  function splitToken(tok) {
    var chars = Array.from(tok);
    var s = 0, e = chars.length;
    while (s < e && !isWordChar(chars[s])) s++;
    while (e > s && !isWordChar(chars[e - 1])) e--;
    return {
      lead: chars.slice(0, s).join(''),
      core: chars.slice(s, e).join(''),
      trail: chars.slice(e).join('')
    };
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    return n;
  }

  function button(cls, text) {
    var b = el('button', cls, text);
    b.type = 'button';
    return b;
  }

  function removeNode(n) { if (n && n.parentNode) n.parentNode.removeChild(n); }

  function restartClass(node, cls, ms, sc) {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
    if (ms && sc) sc.timeout(function () { node.classList.remove(cls); }, ms);
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function starsByRatio(score, max) {
    var r = max ? score / max : 0;
    if (r >= 0.85) return 3;
    if (r >= 0.6) return 2;
    return 1;
  }

  function validQs(arr) {
    var out = [];
    list(arr).forEach(function (q) {
      if (!q || !q.q || !Array.isArray(q.o) || q.o.length < 2) return;
      var a = Number(q.a);
      if (!(a >= 0 && a < q.o.length && Math.floor(a) === a)) return;
      out.push({ q: str(q.q), o: q.o.slice(0, 4).map(str), a: a, e: str(q.e) });
    });
    return out.filter(function (q) { return q.a < q.o.length; });
  }

  function focusNoScroll(node) {
    if (!node || !node.focus) return;
    try { node.focus({ preventScroll: true }); } catch (e) { try { node.focus(); } catch (e2) { /* ignore */ } }
  }

  /* ------------------------------------------------------------------ */
  /* Scope: tracks listeners, timers and animation frames for cleanup    */
  /* ------------------------------------------------------------------ */

  function Scope() {
    this.ls = [];
    this.ts = [];
    this.is = [];
    this.rafs = [];
    this.fns = [];
    this.dead = false;
  }

  Scope.prototype.add = function (fn) { this.fns.push(fn); };

  Scope.prototype.on = function (target, type, fn, opts) {
    var self = this;
    var rec = [target, type, fn, opts];
    target.addEventListener(type, fn, opts);
    this.ls.push(rec);
    return function off() {
      var i = self.ls.indexOf(rec);
      if (i >= 0) {
        self.ls.splice(i, 1);
        target.removeEventListener(type, fn, opts);
      }
    };
  };

  Scope.prototype.timeout = function (fn, ms) {
    var self = this;
    var id = setTimeout(function () {
      var i = self.ts.indexOf(id);
      if (i >= 0) self.ts.splice(i, 1);
      if (!self.dead) fn();
    }, ms || 0);
    this.ts.push(id);
    return id;
  };

  Scope.prototype.interval = function (fn, ms) {
    var self = this;
    var id = setInterval(function () { if (!self.dead) fn(); }, ms);
    this.is.push(id);
    return id;
  };

  Scope.prototype.stopInterval = function (id) {
    clearInterval(id);
    var i = this.is.indexOf(id);
    if (i >= 0) this.is.splice(i, 1);
  };

  Scope.prototype.raf = function (fn) {
    var self = this;
    var id = requestAnimationFrame(function (t) {
      var i = self.rafs.indexOf(id);
      if (i >= 0) self.rafs.splice(i, 1);
      if (!self.dead) fn(t);
    });
    this.rafs.push(id);
    return id;
  };

  Scope.prototype.wait = function (ms) {
    var self = this;
    return new Promise(function (resolve) { self.timeout(resolve, ms); });
  };

  Scope.prototype.clear = function () {
    this.dead = true;
    this.ls.forEach(function (r) { r[0].removeEventListener(r[1], r[2], r[3]); });
    this.ts.forEach(function (id) { clearTimeout(id); });
    this.is.forEach(function (id) { clearInterval(id); });
    this.rafs.forEach(function (id) { cancelAnimationFrame(id); });
    this.fns.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    this.ls = []; this.ts = []; this.is = []; this.rafs = []; this.fns = [];
  };

  /* ------------------------------------------------------------------ */
  /* SVG art (static strings only, never user text)                     */
  /* ------------------------------------------------------------------ */

  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>',
    retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4.2h4.2"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    grip: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13.5 2L4.5 13.5h6.5L10 22l9.5-12H13z" fill="currentColor"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/></svg>',
    lens: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>'
  };

  function iconEl(name, cls) {
    var s = el('span', 'g-ico' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONS[name] || '';
    return s;
  }

  var BLOB = 'M60 14 C80 12 97 25 102 44 C106 58 110 70 104 84 L111 88 L100 92 C92 104 76 110 60 108 C44 110 28 104 20 92 L9 90 L16 82 C10 68 12 52 18 40 C26 24 42 15 60 14 Z';

  function glitchSVG(id) {
    return '' +
      '<svg class="g-gsvg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<defs><radialGradient id="' + id + '" cx="38%" cy="30%" r="78%">' +
      '<stop offset="0" stop-color="#f5d0fe"/><stop offset="0.4" stop-color="#d946ef"/><stop offset="0.8" stop-color="#6d28d9"/><stop offset="1" stop-color="#3b0764"/>' +
      '</radialGradient></defs>' +
      '<g class="g-gl-float"><g class="g-gl-jit">' +
      '<path class="g-gl-ghost g-gl-gc" d="' + BLOB + '" fill="#22d3ee"/>' +
      '<path class="g-gl-ghost g-gl-gm" d="' + BLOB + '" fill="#fb7185"/>' +
      '<path class="g-gl-body" d="' + BLOB + '" fill="url(#' + id + ')" stroke="#f5d0fe" stroke-width="2"/>' +
      '<path d="M30 34 C38 24 50 20 60 20" fill="none" stroke="#fdf4ff" stroke-width="4" stroke-linecap="round" opacity=".45"/>' +
      '<rect class="g-gl-sl g-gl-sl1" x="12" y="48" width="44" height="5" fill="#22d3ee"/>' +
      '<rect class="g-gl-sl g-gl-sl2" x="62" y="90" width="36" height="4" fill="#f0abfc"/>' +
      '<rect class="g-gl-sl g-gl-sl3" x="70" y="30" width="30" height="3" fill="#fde047"/>' +
      '<g class="g-gl-eyes">' +
      '<ellipse cx="45" cy="56" rx="11" ry="12" fill="#ffffff"/>' +
      '<ellipse cx="77" cy="53" rx="13" ry="14" fill="#ffffff"/>' +
      '<circle class="g-gl-pupil" cx="47" cy="58" r="5.5" fill="#1e1b4b"/>' +
      '<circle class="g-gl-pupil" cx="79" cy="56" r="6.5" fill="#1e1b4b"/>' +
      '<circle cx="45" cy="55" r="1.8" fill="#ffffff"/><circle cx="77" cy="52" r="2.2" fill="#ffffff"/>' +
      '</g>' +
      '<path d="M32 40 L55 47" stroke="#1e1b4b" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M92 36 L67 44" stroke="#1e1b4b" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path class="g-gl-mouth" d="M43 81 L50 87 L57 81 L64 87 L71 81 L79 86" fill="none" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="g-gl-laugh">' +
      '<path d="M39 76 Q61 106 84 76 Q61 85 39 76 Z" fill="#1e1b4b"/>' +
      '<path d="M45 79 L49 84 L53 80 L57 85 L61 80.5 L65 85 L69 80 L73 84 L78 78.5 Q61 83.5 45 79 Z" fill="#ffffff"/>' +
      '<ellipse cx="61" cy="94" rx="8" ry="3.5" fill="#fb7185"/>' +
      '</g>' +
      '<rect class="g-gl-px g-gl-px1" x="6" y="28" width="7" height="7" fill="#22d3ee"/>' +
      '<rect class="g-gl-px g-gl-px2" x="106" y="22" width="6" height="6" fill="#f0abfc"/>' +
      '<rect class="g-gl-px g-gl-px3" x="102" y="104" width="7" height="7" fill="#fde047"/>' +
      '<rect class="g-gl-px g-gl-px4" x="12" y="104" width="5" height="5" fill="#fb7185"/>' +
      '</g></g></svg>';
  }

  var HERO_FALLBACK = '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="34" fill="#3B6CFF" opacity=".3"/>' +
    '<circle cx="50" cy="50" r="22" fill="#22D3EE" opacity=".55"/>' +
    '<path d="M50 22l7.2 19.4 20.6.8-16.2 12.8 5.7 19.9L50 63.4 32.7 74.9l5.7-19.9-16.2-12.8 20.6-.8z" fill="#FBBF24"/></svg>';

  function shieldSVG() {
    return '<svg viewBox="0 0 32 36" aria-hidden="true" focusable="false">' +
      '<path class="g-sh-body" d="M16 2 L29 7 V17 C29 26 23 31.5 16 34 C9 31.5 3 26 3 17 V7 Z"/>' +
      '<path class="g-sh-shine" d="M16 6 L25 9.5 V17 C25 23 21 27 16 29.5 Z"/>' +
      '<path class="g-sh-mark" d="M10.5 18 l4 4 7-8" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="g-sh-crack" d="M17 3 L14 12 L19 17 L13 25 L16 34" fill="none" stroke-width="2.2" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function starPoints(cx, cy, R, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var ang = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 ? r : R;
      pts.push((cx + rad * Math.cos(ang)).toFixed(1) + ',' + (cy + rad * Math.sin(ang)).toFixed(1));
    }
    return pts.join(' ');
  }

  function starsSVG(n) {
    n = clamp(Math.round(n) || 1, 1, 3);
    var spots = [[50, 54, 30], [120, 44, 39], [190, 54, 30]];
    var s = '<svg class="g-stars" viewBox="0 0 240 96" role="img" aria-label="' + n + ' of 3 stars">';
    spots.forEach(function (p, i) {
      var on = i < n;
      s += '<polygon class="g-star ' + (on ? 'g-star-on' : 'g-star-off') + '" style="animation-delay:' +
        (0.2 + i * 0.22).toFixed(2) + 's" points="' + starPoints(p[0], p[1], p[2], p[2] * 0.47) + '"/>';
      if (on) {
        s += '<circle class="g-star-spark" style="animation-delay:' + (0.45 + i * 0.22).toFixed(2) + 's" cx="' +
          (p[0] + p[2] * 0.7) + '" cy="' + (p[1] - p[2] * 0.75) + '" r="3"/>';
      }
    });
    return s + '</svg>';
  }

  function ringSVG() {
    return '<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false">' +
      '<circle class="g-ring-bg" cx="40" cy="40" r="34"/>' +
      '<circle class="g-ring-arc" cx="40" cy="40" r="34" stroke-dasharray="213.63" stroke-dashoffset="0" transform="rotate(-90 40 40)"/>' +
      '</svg>';
  }
  var RING_C = 213.63;

  /* ------------------------------------------------------------------ */
  /* Shared UI pieces                                                    */
  /* ------------------------------------------------------------------ */

  function heroNode(ctx, sc, cls) {
    var box = el('div', 'g-hero' + (cls ? ' ' + cls : ''));
    box.appendChild(el('div', 'g-aura'));
    var fb = el('div', 'g-hero-fb');
    fb.innerHTML = HERO_FALLBACK;
    box.appendChild(fb);
    if (ctx.vedyon.img) {
      var img = el('img', 'g-hero-img');
      img.alt = ctx.vedyon.name;
      img.draggable = false;
      sc.on(img, 'error', function () { box.classList.add('g-noimg'); });
      img.src = ctx.vedyon.img;
      box.appendChild(img);
    } else {
      box.classList.add('g-noimg');
    }
    return box;
  }

  function foeNode(cls) {
    var f = el('div', 'g-foe' + (cls ? ' ' + cls : ''));
    f.innerHTML = glitchSVG(uid('gg'));
    return f;
  }

  function hpBar(cls, label) {
    var node = el('div', 'g-hp ' + cls);
    node.setAttribute('role', 'progressbar');
    node.setAttribute('aria-label', label + ' health');
    node.setAttribute('aria-valuemin', '0');
    node.setAttribute('aria-valuemax', '100');
    node.setAttribute('aria-valuenow', '100');
    var fill = el('div', 'g-hp-fill');
    node.appendChild(fill);
    return {
      node: node,
      set: function (f) {
        f = clamp(f, 0, 1);
        fill.style.width = (f * 100).toFixed(1) + '%';
        node.setAttribute('aria-valuenow', String(Math.round(f * 100)));
        node.classList.toggle('g-hp-low', f <= 0.3);
      }
    };
  }

  function normCtx(ctx) {
    ctx = ctx || {};
    var raw = ctx.sfx || {};
    var sfx = {};
    ['click', 'right', 'wrong', 'win', 'boom', 'whoosh', 'tick'].forEach(function (k) {
      sfx[k] = function () {
        try { if (typeof raw[k] === 'function') raw[k](); } catch (e) { /* sound must never break the game */ }
      };
    });
    var v = ctx.vedyon || {};
    return {
      sfx: sfx,
      vedyon: { key: str(v.key), name: str(v.name) || 'Vedyon', img: str(v.img) },
      cmd: str(ctx.cmd) || 'Vedyon, power up!',
      myth: str(ctx.myth),
      pool: list(ctx.pool),
      onDone: function (score, max) {
        try { if (typeof ctx.onDone === 'function') ctx.onDone(score, max); }
        catch (e) { if (window.console) console.error(e); }
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* Arena: HUD (Vedyon, points, combo, Glitchling), stage, effects     */
  /* ------------------------------------------------------------------ */

  function makeArena(root, sc, ctx, game, def, finish, ghosts) {
    var battle = !!def.battle;
    var play = el('div', 'g-play' + (battle ? ' g-play-battle' : ''));

    var hud = el('div', 'g-hud');
    var heroBox = el('div', 'g-fighter g-fighter-hero');
    var hero = heroNode(ctx, sc, '');
    heroBox.appendChild(hero);
    var heroHp = null;
    if (battle) {
      heroHp = hpBar('g-hp-hero', ctx.vedyon.name);
      heroBox.appendChild(heroHp.node);
    }
    heroBox.appendChild(el('div', 'g-fname', ctx.vedyon.name));

    var mid = el('div', 'g-hud-mid');
    if (battle) mid.appendChild(el('div', 'g-vs-badge g-vs-small', 'VS'));
    var pts = el('div', 'g-pts');
    var ptsNum = el('span', 'g-pts-num', '0');
    pts.appendChild(ptsNum);
    pts.appendChild(el('span', 'g-pts-lbl', 'points'));
    var combo = el('div', 'g-combo');
    combo.appendChild(iconEl('bolt'));
    var comboTxt = el('span', null, '');
    combo.appendChild(comboTxt);
    var prog = el('div', 'g-prog', '');
    mid.appendChild(pts);
    mid.appendChild(combo);
    mid.appendChild(prog);

    var foeBox = el('div', 'g-fighter g-fighter-foe');
    var foe = foeNode('');
    var foeHp = hpBar('g-hp-foe', 'Glitchling');
    foeBox.appendChild(foe);
    foeBox.appendChild(foeHp.node);
    foeBox.appendChild(el('div', 'g-fname', 'Glitchling'));

    hud.appendChild(heroBox);
    hud.appendChild(mid);
    hud.appendChild(foeBox);

    var stage = el('div', 'g-stage');
    stage.tabIndex = -1;
    var live = el('div', 'g-sr');
    live.setAttribute('aria-live', 'polite');
    play.appendChild(hud);
    play.appendChild(stage);
    play.appendChild(live);

    var fx = el('div', 'g-fx');
    fx.setAttribute('aria-hidden', 'true');
    root.appendChild(play);
    root.appendChild(fx);

    var state = { points: 0, shown: 0, combo: 0, best: 0, hits: 0, total: 0, tween: 0 };
    var ended = false;

    function pos(node) {
      var a = node.getBoundingClientRect();
      var b = root.getBoundingClientRect();
      return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, w: a.width, h: a.height };
    }

    function floatText(text, at, cls) {
      var p = pos(at || pts);
      var n = el('div', 'g-float' + (cls ? ' ' + cls : ''), text);
      n.style.left = p.x + 'px';
      n.style.top = (p.y - p.h * 0.2) + 'px';
      fx.appendChild(n);
      sc.timeout(function () { removeNode(n); }, 1200);
    }

    function addPoints(n, at) {
      if (!n) return;
      state.points += n;
      if (at !== false) floatText('+' + n, at || pts, 'g-float-pts');
      restartClass(pts, 'g-bump', 500, sc);
      var from = state.shown, to = state.points, t0 = now(), dur = RM ? 0 : 650;
      var token = ++state.tween;
      function step() {
        if (token !== state.tween) return;
        var k = dur ? clamp((now() - t0) / dur, 0, 1) : 1;
        var e = 1 - Math.pow(1 - k, 3);
        state.shown = Math.round(from + (to - from) * e);
        ptsNum.textContent = String(state.shown);
        if (k < 1) sc.raf(step);
      }
      sc.raf(step);
    }

    function updateCombo() {
      if (state.combo >= 2) {
        comboTxt.textContent = 'Combo x' + state.combo;
        combo.classList.add('g-show');
        restartClass(combo, 'g-bump', 500, sc);
        combo.classList.toggle('g-combo-hot', state.combo >= 4);
      } else {
        combo.classList.remove('g-show');
        combo.classList.remove('g-combo-hot');
      }
    }

    function say(t) { live.textContent = t; }

    function good(base, at, o) {
      o = o || {};
      state.combo += 1;
      state.best = Math.max(state.best, state.combo);
      var hits = o.hits || 1;
      state.hits += hits;
      var p = o.exact ? base : base + Math.min(state.combo - 1, 4) * 25;
      addPoints(p, at);
      updateCombo();
      if (o.hp !== false && state.total > 0) foeHp.set(1 - state.hits / state.total);
      restartClass(foe, 'g-hit', 460, sc);
      if (!o.quiet) ctx.sfx.right();
      say('Correct');
      return p;
    }

    function shake() {
      if (RM) return;
      restartClass(root, 'g-shaking', 440, sc);
    }

    function flash(kind) {
      var f = el('div', 'g-flash g-flash-' + (kind || 'bad'));
      fx.appendChild(f);
      sc.timeout(function () { removeNode(f); }, 600);
    }

    function bad(o) {
      o = o || {};
      state.combo = 0;
      updateCombo();
      restartClass(foe, 'g-laugh', 950, sc);
      shake();
      flash('bad');
      if (!o.quiet) ctx.sfx.wrong();
      say('Not quite');
    }

    function explode() {
      var c = pos(foe);
      var ring = el('div', 'g-ring');
      ring.style.left = c.x + 'px';
      ring.style.top = c.y + 'px';
      fx.appendChild(ring);
      var ring2 = el('div', 'g-ring g-ring-2');
      ring2.style.left = c.x + 'px';
      ring2.style.top = c.y + 'px';
      fx.appendChild(ring2);
      var colors = ['var(--c)', 'var(--v)', 'var(--bad)', 'var(--gold)', 'var(--b)', 'var(--ink)'];
      var made = [ring, ring2];
      var count = RM ? 0 : 34;
      for (var i = 0; i < count; i++) {
        var p = el('div', 'g-pt' + (i % 3 === 0 ? ' g-pt-sq' : ''));
        var ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        var dist = 60 + Math.random() * 130;
        var size = 6 + Math.random() * 9;
        p.style.left = c.x + 'px';
        p.style.top = c.y + 'px';
        p.style.width = size.toFixed(1) + 'px';
        p.style.height = size.toFixed(1) + 'px';
        p.style.background = colors[i % colors.length];
        p.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
        p.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
        p.style.animationDelay = Math.floor(Math.random() * 90) + 'ms';
        fx.appendChild(p);
        made.push(p);
      }
      foe.classList.add('g-boom');
      sc.timeout(function () { made.forEach(removeNode); }, 1500);
    }

    function revealHud() {
      try {
        var r = hud.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight || 0;
        if (vh && (r.top < 0 || r.bottom > vh)) hud.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      } catch (e) { /* ignore */ }
    }

    function banner(text, sub) {
      var b = el('div', 'g-cmd');
      b.appendChild(el('div', 'g-cmd-sub', sub || 'Command'));
      b.appendChild(el('div', 'g-cmd-text', text));
      var hp = pos(hud);
      if (hp.h) b.style.top = Math.round(hp.y + hp.h / 2 + 70) + 'px';
      fx.appendChild(b);
      revealHud();
      return b;
    }

    function winSequence(opts) {
      opts = opts || {};
      foeHp.set(0);
      hero.classList.add('g-power');
      if (!opts.noBanner) banner(ctx.cmd, 'Final command');
      return sc.wait(RM ? 150 : (opts.noBanner ? 120 : 700)).then(function () {
        ctx.sfx.boom();
        explode();
        return sc.wait(RM ? 100 : 380);
      }).then(function () {
        ctx.sfx.win();
        return sc.wait(RM ? 900 : 2000);
      });
    }

    function loseSequence() {
      revealHud();
      foe.classList.add('g-laugh');
      floatText('Glitchling escaped!', foe, 'g-float-bad');
      ctx.sfx.wrong();
      return sc.wait(RM ? 400 : 1500);
    }

    function ghost(node, rect) {
      var g = node.cloneNode(true);
      g.classList.remove('g-chip-sel');
      g.classList.remove('g-lifted');
      g.classList.add('g-ghost');
      g.removeAttribute('id');
      g.setAttribute('aria-hidden', 'true');
      g.style.width = rect.width + 'px';
      g.style.height = rect.height + 'px';
      g.style.transform = 'translate(' + rect.left + 'px,' + rect.top + 'px)';
      document.body.appendChild(g);
      ghosts.push(g);
      return g;
    }

    function dropGhost(g) {
      removeNode(g);
      var i = ghosts.indexOf(g);
      if (i >= 0) ghosts.splice(i, 1);
    }

    function returnGhost(g, target, cb) {
      var r = target.getBoundingClientRect();
      g.classList.add('g-ghost-back');
      g.style.transform = 'translate(' + r.left + 'px,' + r.top + 'px)';
      sc.timeout(function () { dropGhost(g); if (cb) cb(); }, RM ? 10 : 300);
    }

    var api = {
      scope: sc,
      root: root,
      stage: stage,
      fx: fx,
      hero: hero,
      foe: foe,
      ctx: ctx,
      on: function (t, type, fn, o) { return sc.on(t, type, fn, o); },
      after: function (ms, fn) { return sc.timeout(fn, ms); },
      every: function (ms, fn) { return sc.interval(fn, ms); },
      stopEvery: function (id) { sc.stopInterval(id); },
      raf: function (fn) { return sc.raf(fn); },
      wait: function (ms) { return sc.wait(ms); },
      sfx: function (k) { if (ctx.sfx[k]) ctx.sfx[k](); },
      setTotal: function (n) { state.total = n; },
      setProgress: function (text) { prog.textContent = text; },
      combo: function () { return state.combo; },
      good: good,
      bad: bad,
      addPoints: addPoints,
      floatText: floatText,
      shake: shake,
      flash: flash,
      explode: explode,
      banner: banner,
      pos: pos,
      say: say,
      setFoeHp: foeHp.set,
      setHeroHp: heroHp ? heroHp.set : function () {},
      anim: function (node, cls, ms) { restartClass(node, cls, ms, sc); },
      ghost: ghost,
      dropGhost: dropGhost,
      returnGhost: returnGhost,
      focus: function () { focusNoScroll(stage); },
      onKey: function (fn) { sc.on(root, 'keydown', fn); },
      end: function (res) {
        if (ended) return;
        ended = true;
        var seq = res.won ? winSequence({ noBanner: !!res.finisher }) : loseSequence();
        seq.then(function () {
          res.points = state.points;
          res.bestCombo = state.best;
          finish(res);
        });
      }
    };
    return api;
  }

  /* ------------------------------------------------------------------ */
  /* Game 1: Myth or Fact (swipe cards)                                 */
  /* ------------------------------------------------------------------ */

  var GAMES = {};

  GAMES.mythfact = {
    label: 'Myth or Fact',
    how: 'Drag each card right for FACT or left for MYTH. You can also tap the buttons or use the left and right arrow keys.',
    items: function (g) { return list(g.items).filter(function (it) { return it && it.t; }); },
    meta: function (g) { return this.items(g).length + ' case cards'; },
    valid: function (g) { return this.items(g).length > 0; },
    play: function (api, game) {
      var items = shuffle(GAMES.mythfact.items(game));
      var n = items.length;
      var idx = 0, score = 0, review = [];
      var phase = 'idle'; /* idle | drag | anim | flipped */
      var top = null;
      api.setTotal(n);

      var wrap = el('div', 'g-mf');
      var hints = el('div', 'g-mf-hints');
      var hl = el('div', 'g-mf-hint g-mf-hint-l');
      hl.appendChild(iconEl('back'));
      hl.appendChild(el('span', null, 'MYTH'));
      var hr = el('div', 'g-mf-hint g-mf-hint-r');
      hr.appendChild(el('span', null, 'FACT'));
      hr.appendChild(iconEl('next'));
      hints.appendChild(hl);
      hints.appendChild(hr);
      var deck = el('div', 'g-mf-deck');
      var ctrl = el('div', 'g-mf-ctrl');
      var bMyth = button('g-btn g-btn-myth');
      bMyth.appendChild(iconEl('cross'));
      bMyth.appendChild(el('span', null, 'Myth'));
      var bFact = button('g-btn g-btn-fact');
      bFact.appendChild(iconEl('check'));
      bFact.appendChild(el('span', null, 'Fact'));
      ctrl.appendChild(bMyth);
      ctrl.appendChild(bFact);
      wrap.appendChild(hints);
      wrap.appendChild(deck);
      wrap.appendChild(ctrl);
      api.stage.appendChild(wrap);

      function setButtons(on) {
        bMyth.classList.toggle('g-off', !on);
        bFact.classList.toggle('g-off', !on);
        bMyth.setAttribute('aria-disabled', on ? 'false' : 'true');
        bFact.setAttribute('aria-disabled', on ? 'false' : 'true');
      }

      function makeCard(item, num) {
        var node = el('div', 'g-mf-card');
        var inner = el('div', 'g-mf-inner');
        var front = el('div', 'g-mf-face g-mf-front');
        front.appendChild(el('div', 'g-mf-num', 'Case card ' + num + ' of ' + n));
        var stampM = el('div', 'g-stamp g-stamp-myth', 'MYTH');
        var stampF = el('div', 'g-stamp g-stamp-fact', 'FACT');
        front.appendChild(stampM);
        front.appendChild(stampF);
        front.appendChild(el('div', 'g-mf-text', item.t));
        front.appendChild(el('div', 'g-mf-tip', 'Myth or fact?'));
        var back = el('div', 'g-mf-face g-mf-back');
        var verdict = el('div', 'g-mf-verdict');
        var truth = el('div', 'g-mf-truth');
        var why = el('p', 'g-mf-why');
        var nextB = button('g-btn g-btn-primary g-mf-next');
        nextB.appendChild(el('span', null, num >= n ? 'See results' : 'Next card'));
        nextB.appendChild(iconEl('next'));
        back.appendChild(verdict);
        back.appendChild(truth);
        back.appendChild(why);
        back.appendChild(nextB);
        inner.appendChild(front);
        inner.appendChild(back);
        node.appendChild(inner);
        var card = { node: node, item: item, stampM: stampM, stampF: stampF, verdict: verdict, truth: truth, why: why, next: nextB, dir: 1 };
        api.on(nextB, 'click', function () { next(); });
        return card;
      }

      function render(promote) {
        Array.prototype.slice.call(deck.querySelectorAll('.g-mf-card')).forEach(removeNode);
        var depthMax = Math.min(2, n - idx - 1);
        for (var d = depthMax; d >= 0; d--) {
          var c = makeCard(items[idx + d], idx + d + 1);
          var startDepth = promote ? Math.min(d + 1, 3) : d;
          if (startDepth > 0) c.node.classList.add('g-d' + startDepth);
          if (d > 0) c.node.setAttribute('aria-hidden', 'true');
          deck.appendChild(c.node);
          if (d === 0) top = c;
          if (promote) {
            (function (node, from, to) {
              api.raf(function () {
                api.raf(function () {
                  node.classList.remove('g-d' + from);
                  if (to > 0) node.classList.add('g-d' + to);
                });
              });
            })(c.node, startDepth, d);
          }
        }
        api.setProgress('Card ' + (idx + 1) + ' of ' + n);
        phase = 'idle';
        setButtons(true);
      }

      function lean(dx) {
        deck.classList.toggle('g-lean-r', dx > 40);
        deck.classList.toggle('g-lean-l', dx < -40);
      }

      function decide(sayFact) {
        if (!top || (phase !== 'idle' && phase !== 'drag')) return;
        phase = 'anim';
        setButtons(false);
        lean(0);
        var c = top;
        var item = c.item;
        var isFact = !!item.fact;
        var ok = sayFact === isFact;
        c.dir = sayFact ? 1 : -1;
        c.node.classList.remove('g-dragging');
        c.node.style.transform = 'translateX(' + (c.dir * 22) + 'px) rotate(' + (c.dir * 3) + 'deg)';
        c.stampF.style.opacity = sayFact ? '1' : '0';
        c.stampM.style.opacity = sayFact ? '0' : '1';

        c.verdict.textContent = '';
        c.verdict.className = 'g-mf-verdict ' + (ok ? 'g-good' : 'g-bad');
        c.verdict.appendChild(iconEl(ok ? 'check' : 'cross'));
        c.verdict.appendChild(el('span', null, ok ? 'Correct!' : 'Not quite'));
        c.truth.textContent = 'This is a ' + (isFact ? 'FACT' : 'MYTH');
        c.truth.className = 'g-mf-truth ' + (isFact ? 'g-is-fact' : 'g-is-myth');
        c.why.textContent = str(item.why);

        review.push({ q: item.t, a: isFact ? 'Fact' : 'Myth', why: item.why, ok: ok });
        if (ok) { score++; api.good(100, c.node); }
        else { api.bad(); api.anim(c.node, 'g-wrongcard', 500); }

        api.after(RM ? 30 : 260, function () {
          c.node.classList.add('g-flipped');
          phase = 'flipped';
          focusNoScroll(c.next);
        });
      }

      function next() {
        if (phase !== 'flipped' || !top) return;
        phase = 'anim';
        var c = top;
        api.sfx('whoosh');
        c.node.classList.add('g-fly');
        var w = deck.clientWidth || 320;
        c.node.style.transform = 'translate(' + (c.dir * (w + 180)) + 'px,-30px) rotate(' + (c.dir * 28) + 'deg)';
        c.node.style.opacity = '0';
        api.after(RM ? 30 : 380, function () {
          idx++;
          if (idx >= n) {
            api.focus();
            api.end({ won: score / n >= 0.5, score: score, max: n, stars: starsByRatio(score, n), review: review });
          } else {
            render(true);
            api.focus();
          }
        });
      }

      api.on(deck, 'pointerdown', function (e) {
        if (phase !== 'idle' || !top || !top.node.contains(e.target)) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        var card = top;
        var pid = e.pointerId, sx = e.clientX, sy = e.clientY, dx = 0, dy = 0;
        phase = 'drag';
        try { card.node.setPointerCapture(pid); } catch (er) { /* ignore */ }
        card.node.classList.add('g-dragging');
        var offs = [];
        function done(ev) {
          if (ev.pointerId !== pid) return;
          offs.forEach(function (f) { f(); });
          if (phase !== 'drag') return;
          card.node.classList.remove('g-dragging');
          if (ev.type === 'pointerup' && Math.abs(dx) > 80) {
            decide(dx > 0);
          } else {
            phase = 'idle';
            card.node.style.transform = '';
            card.stampF.style.opacity = '0';
            card.stampM.style.opacity = '0';
            lean(0);
          }
        }
        offs.push(api.on(card.node, 'pointermove', function (ev) {
          if (ev.pointerId !== pid || phase !== 'drag') return;
          dx = ev.clientX - sx;
          dy = ev.clientY - sy;
          card.node.style.transform = 'translate(' + dx + 'px,' + (dy * 0.25) + 'px) rotate(' + (dx * 0.07) + 'deg)';
          card.stampF.style.opacity = String(clamp(dx / 90, 0, 1));
          card.stampM.style.opacity = String(clamp(-dx / 90, 0, 1));
          lean(dx);
        }));
        offs.push(api.on(card.node, 'pointerup', done));
        offs.push(api.on(card.node, 'pointercancel', done));
      });

      api.on(bMyth, 'click', function () { if (phase === 'idle') decide(false); });
      api.on(bFact, 'click', function () { if (phase === 'idle') decide(true); });
      api.onKey(function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          if (phase === 'idle') decide(e.key === 'ArrowRight');
          else if (phase === 'flipped') next();
        }
      });

      render(false);
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 2: Sort into bins                                              */
  /* ------------------------------------------------------------------ */

  GAMES.sort = {
    label: 'Sort the Clues',
    how: 'Drag each clue chip into the right bin, or tap a chip and then tap a bin. Be quick and careful: the clock is running.',
    data: function (g) {
      var bins = list(g.bins).map(str).filter(Boolean).slice(0, 3);
      var items = list(g.items).filter(function (it) {
        var b = Number(it && it.bin);
        return it && it.t && b >= 0 && b < bins.length && Math.floor(b) === b;
      }).map(function (it) { return { t: str(it.t), bin: Number(it.bin), why: str(it.why) }; });
      return { bins: bins, items: items };
    },
    meta: function (g) { var d = this.data(g); return d.items.length + ' clues, ' + d.bins.length + ' bins'; },
    valid: function (g) { var d = this.data(g); return d.bins.length >= 2 && d.items.length > 0; },
    play: function (api, game) {
      var d = GAMES.sort.data(game);
      var bins = d.bins;
      var items = shuffle(d.items);
      var n = items.length;
      var placed = 0, mistakes = 0, firstTry = 0, sel = null, dragK = null, flashHint = null, done = false;
      var tries = items.map(function () { return 0; });
      var chips = [];
      var suppressUntil = 0;
      var t0 = now(), frozen = null;
      api.setTotal(n);
      api.setProgress('0 of ' + n + ' sorted');

      var wrap = el('div', 'g-sort');
      var bar = el('div', 'g-sort-bar');
      var clock = el('div', 'g-clock');
      clock.appendChild(iconEl('clock'));
      var clockTxt = el('span', null, '0:00');
      clock.appendChild(clockTxt);
      var miss = el('div', 'g-miss', 'Mistakes: 0');
      bar.appendChild(clock);
      bar.appendChild(miss);
      var tray = el('div', 'g-tray');
      tray.setAttribute('aria-label', 'Clue tray');
      var binsWrap = el('div', 'g-bins g-bins-' + bins.length);
      wrap.appendChild(bar);
      wrap.appendChild(tray);
      wrap.appendChild(binsWrap);
      api.stage.appendChild(wrap);

      var binEls = bins.map(function (name, i) {
        var b = el('div', 'g-bin g-bin-c' + i);
        b.setAttribute('data-bin', String(i));
        var head = button('g-bin-head');
        head.appendChild(el('span', 'g-bin-name', name));
        var cnt = el('span', 'g-bin-count', '0');
        head.appendChild(cnt);
        head.setAttribute('aria-label', 'Bin: ' + name);
        var box = el('div', 'g-bin-items');
        b.appendChild(head);
        b.appendChild(box);
        binsWrap.appendChild(b);
        api.on(b, 'click', function () {
          if (done) return;
          if (sel !== null) place(sel, i, null);
          else api.anim(tray, 'g-nudge', 500);
        });
        return { node: b, head: head, box: box, cnt: cnt, count: 0 };
      });

      function refreshHint() {
        var k = sel !== null ? sel : dragK;
        var target = null;
        if (k !== null && tries[k] >= 2) target = items[k].bin;
        else if (flashHint !== null) target = flashHint;
        binEls.forEach(function (B, i) { B.node.classList.toggle('g-bin-hint', i === target); });
      }

      function deselect() {
        if (sel !== null && chips[sel]) {
          chips[sel].classList.remove('g-chip-sel');
          chips[sel].setAttribute('aria-pressed', 'false');
        }
        sel = null;
        binsWrap.classList.remove('g-armed');
        refreshHint();
      }

      function select(k) {
        if (done || !chips[k] || chips[k].parentNode !== tray) return;
        if (sel === k) { deselect(); return; }
        deselect();
        sel = k;
        chips[k].classList.add('g-chip-sel');
        chips[k].setAttribute('aria-pressed', 'true');
        binsWrap.classList.add('g-armed');
        api.sfx('click');
        refreshHint();
      }

      function binAt(x, y) {
        var t = document.elementFromPoint(x, y);
        var b = t && t.closest ? t.closest('.g-bin') : null;
        if (b && binsWrap.contains(b)) return Number(b.getAttribute('data-bin'));
        return null;
      }

      function place(k, b, ghost) {
        var it = items[k], chip = chips[k], B = binEls[b];
        deselect();
        chip.setAttribute('aria-pressed', 'false');
        if (it.bin === b) {
          placed++;
          if (tries[k] === 0) firstTry++;
          removeNode(chip);
          var tag = el('span', 'g-placed g-pop', it.t);
          B.box.appendChild(tag);
          B.count++;
          B.cnt.textContent = String(B.count);
          api.anim(B.node, 'g-bin-ok', 750);
          if (flashHint === b) flashHint = null;
          refreshHint();
          if (ghost) api.dropGhost(ghost);
          api.good(100, B.head);
          api.setProgress(placed + ' of ' + n + ' sorted');
          if (placed === n) finishSort();
        } else {
          mistakes++;
          tries[k]++;
          miss.textContent = 'Mistakes: ' + mistakes;
          api.anim(B.node, 'g-bin-bad', 650);
          api.bad();
          var after = function () {
            chip.classList.remove('g-lifted');
            api.anim(chip, 'g-shake-x', 500);
          };
          if (ghost) api.returnGhost(ghost, chip, after); else after();
          if (tries[k] >= 2) {
            chip.classList.add('g-chip-hinted');
            flashHint = it.bin;
            refreshHint();
            api.after(3200, function () { if (flashHint === it.bin) { flashHint = null; refreshHint(); } });
          }
        }
      }

      function attach(chip, k) {
        api.on(chip, 'click', function () {
          if (now() < suppressUntil) return;
          select(k);
        });
        api.on(chip, 'pointerdown', function (e) {
          if (done || chip.parentNode !== tray) return;
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          var pid = e.pointerId, sx = e.clientX, sy = e.clientY;
          var dragging = false, ghost = null, offX = 0, offY = 0, over = null;
          try { chip.setPointerCapture(pid); } catch (er) { /* ignore */ }
          var offs = [];
          function setOver(b) {
            if (b === over) return;
            if (over !== null) binEls[over].node.classList.remove('g-over');
            over = b;
            if (b !== null) binEls[b].node.classList.add('g-over');
          }
          offs.push(api.on(chip, 'pointermove', function (ev) {
            if (ev.pointerId !== pid) return;
            if (!dragging) {
              if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 7) return;
              dragging = true;
              if (sel !== null) deselect();
              var r0 = chip.getBoundingClientRect();
              offX = sx - r0.left;
              offY = sy - r0.top;
              ghost = api.ghost(chip, r0);
              chip.classList.add('g-lifted');
              dragK = k;
              refreshHint();
              api.sfx('click');
            }
            var x = ev.clientX - offX, y = ev.clientY - offY;
            ghost.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(-3deg) scale(1.06)';
            setOver(binAt(ev.clientX, ev.clientY));
          }));
          function end(ev) {
            if (ev.pointerId !== pid) return;
            offs.forEach(function (f) { f(); });
            if (!dragging) return;
            suppressUntil = now() + 450;
            var target = over;
            setOver(null);
            dragK = null;
            if (target !== null && ev.type === 'pointerup') {
              place(k, target, ghost);
            } else {
              api.returnGhost(ghost, chip, function () { chip.classList.remove('g-lifted'); });
              refreshHint();
            }
          }
          offs.push(api.on(chip, 'pointerup', end));
          offs.push(api.on(chip, 'pointercancel', end));
        });
      }

      items.forEach(function (it, k) {
        var c = button('g-chip', it.t);
        c.setAttribute('aria-pressed', 'false');
        chips[k] = c;
        tray.appendChild(c);
        attach(c, k);
      });

      var tick = api.every(250, function () {
        if (frozen === null) clockTxt.textContent = fmtTime((now() - t0) / 1000);
      });

      function finishSort() {
        done = true;
        frozen = (now() - t0) / 1000;
        api.stopEvery(tick);
        clockTxt.textContent = fmtTime(frozen);
        var stars = mistakes <= 1 ? 3 : mistakes <= 3 ? 2 : 1;
        if (frozen > n * 12) stars = Math.max(1, stars - 1);
        var review = d.items.map(function (it) {
          var k = items.indexOf(it);
          return { q: it.t, a: bins[it.bin], why: it.why, ok: tries[k] === 0 };
        });
        tray.appendChild(el('div', 'g-tray-done', 'All clues sorted!'));
        api.end({
          won: true, score: firstTry, max: n, stars: stars, review: review,
          scoreLabel: 'right first time',
          stats: [['time', fmtTime(frozen)], ['mistakes', String(mistakes)]]
        });
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 3: Match pairs with glowing curves                             */
  /* ------------------------------------------------------------------ */

  var PAIR_COLORS = ['var(--c)', 'var(--gold)', 'var(--v)', 'var(--ok)', 'var(--b)', 'var(--bad)'];

  GAMES.match = {
    label: 'Match the Clues',
    how: 'Tap a term, then tap the clue that matches it. You can also drag a line from one card to the other.',
    pairs: function (g) {
      return list(g.pairs).filter(function (p) { return Array.isArray(p) && p.length >= 2 && p[0] && p[1]; })
        .slice(0, 8).map(function (p) { return [str(p[0]), str(p[1])]; });
    },
    meta: function (g) { return this.pairs(g).length + ' pairs to match'; },
    valid: function (g) { return this.pairs(g).length > 0; },
    play: function (api, game) {
      var pairs = GAMES.match.pairs(game);
      var n = pairs.length;
      var rightOrder = shuffledOrder(n);
      var leftOrder = shuffle(range(n));
      var locked = pairs.map(function () { return false; });
      var wrongOn = pairs.map(function () { return false; });
      var sel = null, matched = 0, firstTry = 0, mistakes = 0, suppressUntil = 0;
      var leftEls = [], rightEls = [], lines = [];
      api.setTotal(n);
      api.setProgress('0 of ' + n + ' matched');

      var wrap = el('div', 'g-match');
      var board = el('div', 'g-mboard');
      var svgNS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'g-mlines');
      svg.setAttribute('aria-hidden', 'true');
      var filterId = uid('mf');
      var defs = document.createElementNS(svgNS, 'defs');
      var filt = document.createElementNS(svgNS, 'filter');
      filt.setAttribute('id', filterId);
      filt.setAttribute('x', '-20%');
      filt.setAttribute('y', '-50%');
      filt.setAttribute('width', '140%');
      filt.setAttribute('height', '200%');
      var blur = document.createElementNS(svgNS, 'feGaussianBlur');
      blur.setAttribute('stdDeviation', '3.5');
      filt.appendChild(blur);
      defs.appendChild(filt);
      svg.appendChild(defs);
      var colL = el('div', 'g-mcol g-mcol-l');
      var colR = el('div', 'g-mcol g-mcol-r');
      colL.appendChild(el('div', 'g-mcol-h', 'Terms'));
      colR.appendChild(el('div', 'g-mcol-h', 'Clues'));
      board.appendChild(colL);
      board.appendChild(colR);
      board.appendChild(svg);
      wrap.appendChild(board);
      api.stage.appendChild(wrap);

      function makeCard(side, i) {
        var b = button('g-mcard g-mcard-' + side);
        b.appendChild(el('span', 'g-mcard-t', pairs[i][side === 'l' ? 0 : 1]));
        b.setAttribute('data-side', side);
        b.setAttribute('data-i', String(i));
        b.setAttribute('aria-pressed', 'false');
        api.on(b, 'click', function () {
          if (now() < suppressUntil) return;
          tap(side, i);
        });
        attachDrag(b, side, i);
        return b;
      }

      leftOrder.forEach(function (i) { leftEls[i] = makeCard('l', i); colL.appendChild(leftEls[i]); });
      rightOrder.forEach(function (i) { rightEls[i] = makeCard('r', i); colR.appendChild(rightEls[i]); });

      function cardOf(side, i) { return side === 'l' ? leftEls[i] : rightEls[i]; }

      function clearSel() {
        if (sel) {
          var c = cardOf(sel.side, sel.i);
          c.classList.remove('g-msel');
          c.setAttribute('aria-pressed', 'false');
        }
        sel = null;
        board.classList.remove('g-mpick-l');
        board.classList.remove('g-mpick-r');
      }

      function tap(side, i) {
        if (locked[i] && cardOf(side, i).classList.contains('g-locked')) return;
        if (!sel || sel.side === side) {
          if (sel && sel.i === i) { clearSel(); return; }
          clearSel();
          sel = { side: side, i: i };
          var c = cardOf(side, i);
          c.classList.add('g-msel');
          c.setAttribute('aria-pressed', 'true');
          board.classList.add(side === 'l' ? 'g-mpick-l' : 'g-mpick-r');
          api.sfx('click');
          return;
        }
        var l = side === 'l' ? i : sel.i;
        var r = side === 'r' ? i : sel.i;
        evaluate(l, r);
      }

      function anchor(node, side) {
        var r = node.getBoundingClientRect(), B = board.getBoundingClientRect();
        return { x: (side === 'l' ? r.right : r.left) - B.left, y: r.top + r.height / 2 - B.top };
      }

      function curveD(p, q) {
        var mx = (q.x - p.x) * 0.5;
        return 'M' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) +
          ' C' + (p.x + mx).toFixed(1) + ' ' + p.y.toFixed(1) + ' ' + (q.x - mx).toFixed(1) + ' ' + q.y.toFixed(1) +
          ' ' + q.x.toFixed(1) + ' ' + q.y.toFixed(1);
      }

      function svgPath(cls) {
        var p = document.createElementNS(svgNS, 'path');
        p.setAttribute('class', cls);
        return p;
      }

      function drawLine(i, color) {
        var g = document.createElementNS(svgNS, 'g');
        var glow = svgPath('g-mline g-mglow');
        glow.setAttribute('filter', 'url(#' + filterId + ')');
        var core = svgPath('g-mline g-mcore');
        glow.setAttribute('pathLength', '1');
        core.setAttribute('pathLength', '1');
        glow.style.stroke = color;
        core.style.stroke = color;
        var d1 = document.createElementNS(svgNS, 'circle');
        var d2 = document.createElementNS(svgNS, 'circle');
        d1.setAttribute('r', '5');
        d2.setAttribute('r', '5');
        d1.setAttribute('class', 'g-mdot');
        d2.setAttribute('class', 'g-mdot');
        d1.style.fill = color;
        d2.style.fill = color;
        g.appendChild(glow);
        g.appendChild(core);
        g.appendChild(d1);
        g.appendChild(d2);
        svg.appendChild(g);
        var rec = { i: i, glow: glow, core: core, d1: d1, d2: d2 };
        lines.push(rec);
        place(rec);
        api.raf(function () {
          api.raf(function () {
            glow.classList.add('g-drawn');
            core.classList.add('g-drawn');
          });
        });
      }

      function place(rec) {
        var p = anchor(leftEls[rec.i], 'l'), q = anchor(rightEls[rec.i], 'r');
        var dd = curveD(p, q);
        rec.glow.setAttribute('d', dd);
        rec.core.setAttribute('d', dd);
        rec.d1.setAttribute('cx', p.x.toFixed(1));
        rec.d1.setAttribute('cy', p.y.toFixed(1));
        rec.d2.setAttribute('cx', q.x.toFixed(1));
        rec.d2.setAttribute('cy', q.y.toFixed(1));
      }

      api.on(window, 'resize', function () { lines.forEach(place); });
      if (window.ResizeObserver) {
        var ro = new ResizeObserver(function () { lines.forEach(place); });
        ro.observe(board);
        ro.observe(colL);
        ro.observe(colR);
        api.scope.add(function () { ro.disconnect(); });
      }

      function evaluate(l, r) {
        var L = leftEls[l], R = rightEls[r];
        clearSel();
        if (locked[l] || locked[r]) return;
        if (l === r) {
          locked[l] = true;
          matched++;
          if (!wrongOn[l]) firstTry++;
          var color = PAIR_COLORS[(matched - 1) % PAIR_COLORS.length];
          [L, R].forEach(function (c) {
            c.classList.add('g-locked');
            c.style.setProperty('--pc', color);
            c.setAttribute('aria-disabled', 'true');
            c.appendChild(iconEl('check', 'g-mcheck'));
          });
          drawLine(l, color);
          api.good(100, R);
          api.setProgress(matched + ' of ' + n + ' matched');
          if (matched === n) {
            var review = pairs.map(function (p, i) { return { q: p[0], a: p[1], ok: !wrongOn[i] }; });
            var stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
            api.after(RM ? 50 : 500, function () {
              api.end({ won: true, score: firstTry, max: n, stars: stars, review: review, scoreLabel: 'right first time', stats: [['mistakes', String(mistakes)]] });
            });
          }
        } else {
          wrongOn[l] = true;
          mistakes++;
          api.anim(L, 'g-mbad', 650);
          api.anim(R, 'g-mbad', 650);
          api.bad();
        }
      }

      function attachDrag(card, side, i) {
        api.on(card, 'pointerdown', function (e) {
          if (locked[i]) return;
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          var pid = e.pointerId, sx = e.clientX, sy = e.clientY;
          var dragging = false, rubber = null, start = null, over = null;
          try { card.setPointerCapture(pid); } catch (er) { /* ignore */ }
          var offs = [];
          function setOver(c) {
            if (c === over) return;
            if (over) over.classList.remove('g-mover');
            over = c;
            if (c) c.classList.add('g-mover');
          }
          offs.push(api.on(card, 'pointermove', function (ev) {
            if (ev.pointerId !== pid) return;
            if (!dragging) {
              if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 9) return;
              dragging = true;
              clearSel();
              start = anchor(card, side);
              rubber = svgPath('g-rubber');
              svg.appendChild(rubber);
              card.classList.add('g-msel');
            }
            var B = board.getBoundingClientRect();
            var q = { x: ev.clientX - B.left, y: ev.clientY - B.top };
            rubber.setAttribute('d', curveD(start, q));
            var t = document.elementFromPoint(ev.clientX, ev.clientY);
            var c = t && t.closest ? t.closest('.g-mcard') : null;
            if (c && board.contains(c) && c.getAttribute('data-side') !== side &&
                !locked[Number(c.getAttribute('data-i'))]) setOver(c);
            else setOver(null);
          }));
          function end(ev) {
            if (ev.pointerId !== pid) return;
            offs.forEach(function (f) { f(); });
            if (!dragging) return;
            suppressUntil = now() + 450;
            removeNode(rubber);
            card.classList.remove('g-msel');
            var target = over;
            setOver(null);
            if (target && ev.type === 'pointerup') {
              var j = Number(target.getAttribute('data-i'));
              if (side === 'l') evaluate(i, j); else evaluate(j, i);
            }
          }
          offs.push(api.on(card, 'pointerup', end));
          offs.push(api.on(card, 'pointercancel', end));
        });
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 4: Sequence (drag to reorder)                                  */
  /* ------------------------------------------------------------------ */

  function flipList(container, mutate) {
    var kids = Array.prototype.slice.call(container.children);
    var first = kids.map(function (k) { return k.getBoundingClientRect().top; });
    mutate();
    if (RM) return;
    var moved = [];
    kids.forEach(function (k, i) {
      var dy = first[i] - k.getBoundingClientRect().top;
      if (Math.abs(dy) < 0.5) return;
      k.style.transition = 'none';
      k.style.transform = 'translateY(' + dy + 'px)';
      moved.push(k);
    });
    void container.offsetHeight;
    moved.forEach(function (k) {
      k.style.transition = '';
      k.style.transform = '';
    });
  }

  GAMES.sequence = {
    label: 'Put it in Order',
    how: 'Drag the tiles by their handles, or use the arrow buttons, to put the steps in the right order. Then press Check order.',
    steps: function (g) { return list(g.steps).map(str).filter(Boolean).slice(0, 9); },
    meta: function (g) { return this.steps(g).length + ' steps to order'; },
    valid: function (g) { return this.steps(g).length > 1; },
    play: function (api, game) {
      var steps = GAMES.sequence.steps(game);
      var n = steps.length;
      var order = shuffledOrder(n);
      var attempts = 0, bestCorrect = 0, firstScore = 0, solvedFlag = false, dragging = false;
      api.setTotal(n);
      api.setProgress('Attempts: 0');

      var wrap = el('div', 'g-seq');
      wrap.appendChild(el('div', 'g-seq-top', 'First step at the top'));
      var listEl = el('ol', 'g-seq-list');
      var foot = el('div', 'g-seq-foot');
      var status = el('div', 'g-seq-status', 'Arrange the steps, then check.');
      var checkB = button('g-btn g-btn-primary');
      checkB.appendChild(iconEl('lens'));
      checkB.appendChild(el('span', null, 'Check order'));
      foot.appendChild(status);
      foot.appendChild(checkB);
      var whyBox = el('div', 'g-why-panel');
      wrap.appendChild(listEl);
      wrap.appendChild(foot);
      wrap.appendChild(whyBox);
      api.stage.appendChild(wrap);

      function tiles() { return Array.prototype.slice.call(listEl.children); }

      function renumber() {
        tiles().forEach(function (t, i) {
          t.querySelector('.g-tile-num').textContent = String(i + 1);
          t.querySelector('.g-up').classList.toggle('g-off', i === 0);
          t.querySelector('.g-down').classList.toggle('g-off', i === n - 1);
        });
      }

      function clearMarks() {
        tiles().forEach(function (t) { t.classList.remove('g-ok'); t.classList.remove('g-no'); });
      }

      function move(tile, dir) {
        if (solvedFlag || dragging) return;
        var ts = tiles(), i = ts.indexOf(tile), j = i + dir;
        if (j < 0 || j >= ts.length) return;
        flipList(listEl, function () {
          if (dir < 0) listEl.insertBefore(tile, ts[j]);
          else listEl.insertBefore(tile, ts[j].nextSibling);
        });
        renumber();
        clearMarks();
        api.sfx('click');
      }

      order.forEach(function (k) {
        var t = el('li', 'g-tile');
        t.setAttribute('data-k', String(k));
        var grip = el('div', 'g-grip');
        grip.appendChild(el('span', 'g-tile-num', ''));
        grip.appendChild(iconEl('grip'));
        grip.setAttribute('aria-hidden', 'true');
        var text = el('div', 'g-tile-text', steps[k]);
        var btns = el('div', 'g-tile-btns');
        var up = button('g-mini g-up');
        up.appendChild(iconEl('up'));
        up.setAttribute('aria-label', 'Move up: ' + steps[k]);
        var down = button('g-mini g-down');
        down.appendChild(iconEl('down'));
        down.setAttribute('aria-label', 'Move down: ' + steps[k]);
        btns.appendChild(up);
        btns.appendChild(down);
        t.appendChild(grip);
        t.appendChild(text);
        t.appendChild(btns);
        listEl.appendChild(t);
        api.on(up, 'click', function () { move(t, -1); focusNoScroll(up.classList.contains('g-off') ? down : up); });
        api.on(down, 'click', function () { move(t, 1); focusNoScroll(down.classList.contains('g-off') ? up : down); });
        api.on(t, 'pointerdown', function (e) { startDrag(t, e); });
      });
      renumber();

      function startDrag(tile, e) {
        if (solvedFlag || dragging) return;
        if (e.target.closest && e.target.closest('.g-tile-btns')) return;
        var onGrip = !!(e.target.closest && e.target.closest('.g-grip'));
        if (e.pointerType === 'touch' && !onGrip) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        e.preventDefault();
        var ts = tiles();
        var from = ts.indexOf(tile);
        var rects = ts.map(function (t) { return t.getBoundingClientRect(); });
        var gap = ts.length > 1 ? Math.max(0, rects[1].top - rects[0].bottom) : 8;
        var h = rects[from].height + gap;
        var pid = e.pointerId, startY = e.clientY, dy = 0, target = from;
        var minDy = rects[0].top - rects[from].top;
        var maxDy = rects[ts.length - 1].bottom - rects[from].bottom;
        dragging = true;
        try { tile.setPointerCapture(pid); } catch (er) { /* ignore */ }
        tile.classList.add('g-dragging');
        clearMarks();
        api.sfx('click');
        var offs = [];
        offs.push(api.on(tile, 'pointermove', function (ev) {
          if (ev.pointerId !== pid) return;
          dy = clamp(ev.clientY - startY, minDy - 6, maxDy + 6);
          tile.style.transform = 'translateY(' + dy + 'px) scale(1.02)';
          var center = rects[from].top + rects[from].height / 2 + dy;
          var t = from;
          for (var i = 0; i < ts.length; i++) {
            if (i === from) continue;
            var mid = rects[i].top + rects[i].height / 2;
            if (i < from && center < mid) t = Math.min(t, i);
            if (i > from && center > mid) t = Math.max(t, i);
          }
          if (t !== target) { target = t; api.sfx('tick'); }
          ts.forEach(function (o, i) {
            if (i === from) return;
            var shift = 0;
            if (from < target && i > from && i <= target) shift = -h;
            if (target < from && i >= target && i < from) shift = h;
            o.style.transform = shift ? 'translateY(' + shift + 'px)' : '';
          });
        }));
        function end(ev) {
          if (ev.pointerId !== pid) return;
          offs.forEach(function (f) { f(); });
          var visualTop = rects[from].top + dy;
          ts.forEach(function (t) { t.style.transition = 'none'; t.style.transform = ''; });
          var rest = ts.filter(function (t) { return t !== tile; });
          rest.splice(target, 0, tile);
          rest.forEach(function (t) { listEl.appendChild(t); });
          var newTop = tile.getBoundingClientRect().top;
          tile.style.transform = 'translateY(' + (visualTop - newTop) + 'px)';
          void listEl.offsetHeight;
          ts.forEach(function (t) { t.style.transition = ''; });
          tile.classList.remove('g-dragging');
          tile.style.transform = '';
          dragging = false;
          renumber();
        }
        offs.push(api.on(tile, 'pointerup', end));
        offs.push(api.on(tile, 'pointercancel', end));
      }

      api.on(checkB, 'click', function () {
        if (solvedFlag || dragging) return;
        attempts++;
        var correct = 0;
        tiles().forEach(function (t, i) {
          var ok = Number(t.getAttribute('data-k')) === i;
          t.classList.toggle('g-ok', ok);
          t.classList.toggle('g-no', !ok);
          if (ok) correct++;
        });
        if (attempts === 1) firstScore = correct;
        api.setProgress('Attempts: ' + attempts);
        var gain = correct - bestCorrect;
        if (correct === n) {
          if (gain > 0) api.good(gain * 60, checkB, { exact: true, hits: gain });
          solved();
          return;
        }
        status.textContent = correct + ' of ' + n + ' in the right place. Keep going!';
        if (gain > 0) {
          bestCorrect = correct;
          api.good(gain * 60, checkB, { exact: true, hits: gain });
        } else {
          api.bad();
        }
      });

      function solved() {
        solvedFlag = true;
        bestCorrect = n;
        listEl.classList.add('g-solved');
        tiles().forEach(function (t, i) { t.style.animationDelay = (i * 70) + 'ms'; });
        Array.prototype.slice.call(wrap.querySelectorAll('.g-mini')).forEach(function (b) { b.classList.add('g-off'); b.setAttribute('aria-disabled', 'true'); });
        checkB.classList.add('g-hide');
        status.textContent = attempts === 1 ? 'Perfect order on the first try!' : 'Solved in ' + attempts + ' attempts.';
        if (game.why) {
          whyBox.textContent = '';
          whyBox.appendChild(el('div', 'g-why-h', 'Why this order'));
          whyBox.appendChild(el('p', 'g-why-t', game.why));
          whyBox.classList.add('g-show');
        }
        var stars = attempts === 1 ? 3 : attempts === 2 ? 2 : 1;
        var review = steps.map(function (s, i) { return { q: 'Step ' + (i + 1), a: s, ok: true }; });
        api.after(RM ? 600 : 1700, function () {
          api.end({ won: true, score: Math.max(1, n - (attempts - 1)), max: n, stars: stars, review: review, note: str(game.why),
            scoreLabel: 'score', stats: [['attempts', String(attempts)], ['right on first check', firstScore + ' / ' + n]] });
        });
      }
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 5: Rapid fire with countdown ring                              */
  /* ------------------------------------------------------------------ */

  GAMES.rapidfire = {
    label: 'Rapid Fire',
    how: 'Answer before the ring runs out. Fast answers earn a speed bonus and streaks multiply your points up to x3. Keys 1 to 4 work too.',
    meta: function (g) {
      var s = clamp(Number(g.seconds) || 12, 4, 60);
      return validQs(g.qs).length + ' questions, ' + s + ' seconds each';
    },
    valid: function (g) { return validQs(g.qs).length > 0; },
    play: function (api, game) {
      var qs = validQs(game.qs);
      var n = qs.length;
      var secs = clamp(Number(game.seconds) || 12, 4, 60);
      var i = 0, score = 0, locked = true, t0 = 0, lastSec = 0, review = [], current = [];
      api.setTotal(n);

      var wrap = el('div', 'g-rf');
      var top = el('div', 'g-rf-top');
      var ring = el('div', 'g-ring-wrap');
      ring.innerHTML = ringSVG();
      var ringNum = el('div', 'g-ring-num', String(secs));
      ring.appendChild(ringNum);
      var arc = ring.querySelector('.g-ring-arc');
      var mult = el('div', 'g-mult');
      var multX = el('span', 'g-mult-x', 'x1');
      mult.appendChild(multX);
      mult.appendChild(el('span', 'g-mult-l', 'multiplier'));
      top.appendChild(ring);
      top.appendChild(mult);
      var qEl = el('div', 'g-rf-q');
      var opts = el('div', 'g-rf-opts');
      var fb = el('div', 'g-rf-fb');
      wrap.appendChild(top);
      wrap.appendChild(qEl);
      wrap.appendChild(opts);
      wrap.appendChild(fb);
      api.stage.appendChild(wrap);

      function setMult(m) {
        multX.textContent = 'x' + m;
        mult.className = 'g-mult g-mult-' + m;
        api.anim(mult, 'g-bump', 500);
      }

      function setRing(left) {
        var f = clamp(left / secs, 0, 1);
        arc.style.strokeDashoffset = (RING_C * (1 - f)).toFixed(2);
        var s = Math.max(0, Math.ceil(left));
        if (s !== lastSec) {
          lastSec = s;
          ringNum.textContent = String(s);
          if (s <= 3 && s > 0) {
            api.sfx('tick');
            ring.classList.add('g-ring-low');
            api.anim(ringNum, 'g-tickpop', 300);
          }
        }
      }

      function loop() {
        api.raf(function () {
          if (locked) return;
          var left = secs - (now() - t0) / 1000;
          if (left <= 0) { setRing(0); timeUp(); return; }
          setRing(left);
          loop();
        });
      }

      function show() {
        var q = qs[i];
        var hadFocus = wrap.contains(document.activeElement);
        api.setProgress('Question ' + (i + 1) + ' of ' + n);
        qEl.textContent = q.q;
        api.anim(qEl, 'g-qin', 500);
        opts.textContent = '';
        current = q.o.map(function (o, k) {
          var b = button('g-opt');
          b.appendChild(el('span', 'g-opt-k', String(k + 1)));
          b.appendChild(el('span', 'g-opt-t', o));
          api.on(b, 'click', function () { answer(k); });
          opts.appendChild(b);
          return b;
        });
        fb.textContent = '';
        fb.className = 'g-rf-fb';
        ring.classList.remove('g-ring-low');
        if (hadFocus) api.focus();
        locked = false;
        t0 = now();
        lastSec = -1;
        setRing(secs);
        loop();
      }

      function settle(k, ok) {
        current.forEach(function (b, j) {
          b.classList.add('g-opt-done');
          b.setAttribute('aria-disabled', 'true');
          if (j === qs[i].a) b.classList.add('g-opt-right');
          else if (j === k) b.classList.add('g-opt-wrong');
          else b.classList.add('g-opt-dim');
        });
        if (!ok && k >= 0) api.anim(current[k], 'g-shake-x', 450);
      }

      function answer(k) {
        if (locked) return;
        locked = true;
        var q = qs[i];
        var left = Math.max(0, secs - (now() - t0) / 1000);
        var ok = k === q.a;
        settle(k, ok);
        if (ok) {
          score++;
          var c = api.combo() + 1;
          var m = c >= 6 ? 3 : c >= 3 ? 2 : 1;
          var speed = Math.round(60 * left / secs);
          api.good((100 + speed) * m, current[k], { exact: true });
          setMult(m);
          fb.textContent = (speed >= 35 ? 'Lightning fast! ' : 'Correct! ') + 'Speed bonus +' + speed + (m > 1 ? ', points x' + m : '');
          fb.className = 'g-rf-fb g-good';
        } else {
          api.bad();
          setMult(1);
          fb.textContent = 'The answer is: ' + q.o[q.a];
          fb.className = 'g-rf-fb g-bad';
        }
        review.push({ q: q.q, a: q.o[q.a], ok: ok, note: ok ? '' : 'You chose: ' + q.o[k] });
        api.after(ok ? (RM ? 700 : 1100) : (RM ? 1500 : 2000), nextQ);
      }

      function timeUp() {
        if (locked) return;
        locked = true;
        var q = qs[i];
        settle(-1, false);
        api.bad();
        setMult(1);
        fb.textContent = 'Time up! The answer is: ' + q.o[q.a];
        fb.className = 'g-rf-fb g-bad';
        review.push({ q: q.q, a: q.o[q.a], ok: false, note: 'Time ran out' });
        api.after(RM ? 1500 : 2000, nextQ);
      }

      function nextQ() {
        i++;
        if (i >= n) {
          api.end({ won: score / n >= 0.5, score: score, max: n, stars: starsByRatio(score, n), review: review });
        } else {
          show();
        }
      }

      api.onKey(function (e) {
        if (locked) return;
        var k = '1234'.indexOf(e.key);
        if (k < 0) k = 'abcd'.indexOf(String(e.key).toLowerCase());
        if (k >= 0 && k < current.length) { e.preventDefault(); answer(k); }
      });

      show();
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 6: Odd one out                                                 */
  /* ------------------------------------------------------------------ */

  GAMES.oddone = {
    label: 'Odd One Out',
    how: 'Four clues float in front of you. Tap the one that does not belong. You have three shields, and each wrong pick breaks one.',
    rounds: function (g) {
      return list(g.rounds).filter(function (r) {
        var a = Number(r && r.a);
        return r && Array.isArray(r.o) && r.o.length >= 2 && a >= 0 && a < r.o.length && Math.floor(a) === a;
      }).map(function (r) { return { o: r.o.slice(0, 4).map(str), a: Number(r.a), why: str(r.why) }; })
        .filter(function (r) { return r.a < r.o.length; });
    },
    meta: function (g) { return this.rounds(g).length + ' rounds, 3 shields'; },
    valid: function (g) { return this.rounds(g).length > 0; },
    play: function (api, game) {
      var rounds = GAMES.oddone.rounds(game);
      var n = rounds.length;
      var i = 0, score = 0, lives = 3, locked = true, review = [], tiles = [];
      api.setTotal(n);

      var wrap = el('div', 'g-odd');
      var top = el('div', 'g-odd-top');
      var shields = el('div', 'g-shields');
      shields.setAttribute('aria-label', '3 shields left');
      var shieldEls = [0, 1, 2].map(function () {
        var s = el('span', 'g-shield');
        s.innerHTML = shieldSVG();
        shields.appendChild(s);
        return s;
      });
      top.appendChild(shields);
      top.appendChild(el('div', 'g-odd-prompt', 'Which one does not belong?'));
      var grid = el('div', 'g-odd-grid');
      var panel = el('div', 'g-why-panel');
      wrap.appendChild(top);
      wrap.appendChild(grid);
      wrap.appendChild(panel);
      api.stage.appendChild(wrap);

      function show() {
        var r = rounds[i];
        api.setProgress('Round ' + (i + 1) + ' of ' + n);
        grid.textContent = '';
        panel.textContent = '';
        panel.classList.remove('g-show');
        tiles = r.o.map(function (o, k) {
          var b = button('g-odd-tile g-odd-f' + k, o);
          b.style.animationDelay = (k * -0.7).toFixed(1) + 's';
          api.on(b, 'click', function () { pick(k); });
          grid.appendChild(b);
          return b;
        });
        api.anim(grid, 'g-qin', 500);
        locked = false;
      }

      function pick(k) {
        if (locked) return;
        locked = true;
        var r = rounds[i];
        var ok = k === r.a;
        tiles.forEach(function (t, j) {
          t.setAttribute('aria-disabled', 'true');
          t.style.animationDelay = '0s';
          if (j === r.a) t.classList.add('g-odd-win');
          else if (j === k) t.classList.add('g-odd-lose');
          else t.classList.add('g-odd-dim');
        });
        if (ok) {
          score++;
          api.good(100, tiles[k]);
        } else {
          lives--;
          var s = shieldEls[lives];
          if (s) { s.classList.add('g-shield-lost'); api.anim(s, 'g-shield-break', 700); }
          shields.setAttribute('aria-label', lives + ' shields left');
          api.anim(tiles[k], 'g-shake-x', 450);
          api.bad();
        }
        review.push({ q: r.o.join(', '), a: 'Odd one out: ' + r.o[r.a], why: r.why, ok: ok });
        var last = i >= n - 1 || lives <= 0;
        panel.textContent = '';
        var v = el('div', 'g-why-verdict ' + (ok ? 'g-good' : 'g-bad'));
        v.appendChild(iconEl(ok ? 'check' : 'cross'));
        v.appendChild(el('span', null, ok ? 'Spot on! ' + r.o[r.a] + ' is the odd one out.' : 'The odd one out is ' + r.o[r.a] + '.'));
        panel.appendChild(v);
        if (r.why) panel.appendChild(el('p', 'g-why-t', r.why));
        if (lives <= 0) panel.appendChild(el('p', 'g-why-warn', 'All shields are broken!'));
        var nb = button('g-btn g-btn-primary');
        nb.appendChild(el('span', null, last ? 'See result' : 'Next round'));
        nb.appendChild(iconEl('next'));
        api.on(nb, 'click', function () { if (nb.classList.contains('g-off')) return; nb.classList.add('g-off'); next(); });
        panel.appendChild(nb);
        panel.classList.add('g-show');
        api.after(RM ? 0 : 350, function () { focusNoScroll(nb); });
      }

      function next() {
        i++;
        if (lives <= 0 || i >= n) {
          api.focus();
          api.end({ won: lives > 0 && score / n >= 0.5, score: score, max: n, stars: starsByRatio(score, n), review: review,
            stats: [['shields left', String(Math.max(0, lives))]] });
        } else {
          show();
          api.focus();
        }
      }

      api.onKey(function (e) {
        if (locked) return;
        var k = '1234'.indexOf(e.key);
        if (k >= 0 && k < tiles.length) { e.preventDefault(); pick(k); }
      });

      show();
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 7: Spot the error (tap the wrong word)                         */
  /* ------------------------------------------------------------------ */

  GAMES.spoterror = {
    label: 'Spot the Error',
    how: 'Each sentence hides one wrong word. Tap it to fix it. You get three tries per sentence.',
    items: function (g) {
      return list(g.items).filter(function (it) { return it && it.s && it.wrong; })
        .slice(0, 8).map(function (it) { return { s: str(it.s), wrong: str(it.wrong), fix: str(it.fix), why: str(it.why) }; });
    },
    meta: function (g) { return this.items(g).length + ' sentences'; },
    valid: function (g) { return this.items(g).length > 0; },
    play: function (api, game) {
      var items = GAMES.spoterror.items(game);
      var n = items.length;
      var i = 0, score = 0, tries = 3, locked = true, review = [], chips = [], parts = [], target = -1;
      api.setTotal(n);

      var wrap = el('div', 'g-spot');
      var top = el('div', 'g-spot-top');
      var lbl = el('div', 'g-spot-lbl');
      lbl.appendChild(iconEl('lens'));
      lbl.appendChild(el('span', null, 'Tap the wrong word'));
      var triesEl = el('div', 'g-tries');
      top.appendChild(lbl);
      top.appendChild(triesEl);
      var sent = el('div', 'g-sent');
      var panel = el('div', 'g-why-panel');
      wrap.appendChild(top);
      wrap.appendChild(sent);
      wrap.appendChild(panel);
      api.stage.appendChild(wrap);

      function renderTries() {
        triesEl.textContent = '';
        for (var k = 0; k < 3; k++) {
          var dot = el('span', 'g-try' + (k < tries ? ' g-try-on' : ''));
          triesEl.appendChild(dot);
        }
        triesEl.appendChild(el('span', 'g-try-txt', tries + (tries === 1 ? ' try left' : ' tries left')));
      }

      function show() {
        var it = items[i];
        api.setProgress('Sentence ' + (i + 1) + ' of ' + n);
        sent.textContent = '';
        panel.textContent = '';
        panel.classList.remove('g-show');
        tries = 3;
        renderTries();
        var want = normWord(it.wrong);
        target = -1;
        var toks = it.s.split(/\s+/).filter(Boolean);
        parts = toks.map(splitToken);
        chips = toks.map(function (tok, k) {
          var b = button('g-wchip', tok);
          if (target < 0 && parts[k].core && normWord(parts[k].core) === want) target = k;
          api.on(b, 'click', function () { tap(k); });
          sent.appendChild(b);
          return b;
        });
        api.anim(sent, 'g-qin', 500);
        locked = false;
      }

      function tap(k) {
        if (locked) return;
        var b = chips[k];
        if (b.classList.contains('g-wchip-bad')) return;
        if (k === target) {
          locked = true;
          reveal(true);
          return;
        }
        tries--;
        b.classList.add('g-wchip-bad');
        b.setAttribute('aria-disabled', 'true');
        api.anim(b, 'g-shake-x', 450);
        api.bad();
        renderTries();
        if (tries <= 0) {
          locked = true;
          api.after(RM ? 50 : 550, function () { reveal(false); });
        }
      }

      function fixChip(b, p, fix, cls) {
        b.classList.add('g-wchip-flip');
        api.after(RM ? 0 : 200, function () {
          b.textContent = '';
          if (p.lead) b.appendChild(document.createTextNode(p.lead));
          b.appendChild(el('s', 'g-old', p.core));
          b.appendChild(document.createTextNode(' '));
          b.appendChild(el('span', 'g-new', fix));
          if (p.trail) b.appendChild(document.createTextNode(p.trail));
          b.classList.add(cls);
        });
      }

      function reveal(ok) {
        var it = items[i];
        var cls = ok ? 'g-wchip-fixed' : 'g-wchip-revealed';
        if (target >= 0) {
          fixChip(chips[target], parts[target], it.fix, cls);
        } else {
          var extra = button('g-wchip');
          sent.appendChild(extra);
          fixChip(extra, { lead: '', core: it.wrong, trail: '' }, it.fix, cls);
        }
        chips.forEach(function (c) { c.setAttribute('aria-disabled', 'true'); });
        sent.classList.add('g-sent-done');
        if (ok) {
          score++;
          api.good(tries === 3 ? 100 : tries === 2 ? 70 : 40, chips[target]);
        } else {
          api.sfx('whoosh');
        }
        review.push({ q: it.s, a: it.wrong + ' should be ' + it.fix, why: it.why, ok: ok });
        panel.textContent = '';
        var v = el('div', 'g-why-verdict ' + (ok ? 'g-good' : 'g-bad'));
        v.appendChild(iconEl(ok ? 'check' : 'cross'));
        v.appendChild(el('span', null, ok ? 'Error fixed: ' + it.wrong + ' becomes ' + it.fix + '.' : 'The wrong word was ' + it.wrong + '. It should be ' + it.fix + '.'));
        panel.appendChild(v);
        if (it.why) panel.appendChild(el('p', 'g-why-t', it.why));
        var nb = button('g-btn g-btn-primary');
        nb.appendChild(el('span', null, i >= n - 1 ? 'See result' : 'Next sentence'));
        nb.appendChild(iconEl('next'));
        api.on(nb, 'click', function () { if (nb.classList.contains('g-off')) return; nb.classList.add('g-off'); next(); });
        panel.appendChild(nb);
        panel.classList.add('g-show');
        api.after(RM ? 0 : 400, function () { focusNoScroll(nb); });
      }

      function next() {
        i++;
        sent.classList.remove('g-sent-done');
        if (i >= n) {
          api.focus();
          api.end({ won: score / n >= 0.5, score: score, max: n, stars: starsByRatio(score, n), review: review, scoreLabel: 'errors fixed' });
        } else {
          show();
          api.focus();
        }
      }

      show();
    }
  };

  /* ------------------------------------------------------------------ */
  /* Game 8: Vedyon Battle (review days)                                 */
  /* ------------------------------------------------------------------ */

  GAMES.battle = {
    battle: true,
    label: 'Vedyon Battle',
    how: 'Answer correctly to attack. A wrong answer lets the Glitchling strike back. You have 20 seconds per question, and fast answers land critical hits.',
    meta: function (g, ctx) {
      var c = validQs(ctx.pool).length;
      return c ? '10 questions from this week' : '';
    },
    valid: function (g, ctx) { return validQs(ctx.pool).length > 0; },
    play: function (api, game, ctx) {
      var pool = validQs(ctx.pool);
      var queue = [];
      while (queue.length < 10) queue = queue.concat(shuffle(pool));
      queue = queue.slice(0, 10);
      var SECS = 20, HERO_DMG = 25;
      var foeHp = 100, heroHp = 100;
      var i = 0, correct = 0, asked = 0, locked = true, t0 = 0, lastSec = -1, review = [], current = [];
      api.setTotal(0);

      var wrap = el('div', 'g-bt');
      var tbar = el('div', 'g-tbar');
      var tfill = el('div', 'g-tbar-fill');
      tbar.appendChild(tfill);
      var tnum = el('div', 'g-tbar-num', String(SECS));
      var timerRow = el('div', 'g-bt-timer');
      timerRow.appendChild(iconEl('clock'));
      timerRow.appendChild(tbar);
      timerRow.appendChild(tnum);
      var qEl = el('div', 'g-bt-q');
      var opts = el('div', 'g-bt-opts');
      var fb = el('div', 'g-why-panel g-bt-fb');
      wrap.appendChild(timerRow);
      wrap.appendChild(qEl);
      wrap.appendChild(opts);
      wrap.appendChild(fb);
      api.stage.appendChild(wrap);

      function setTimer(left) {
        var f = clamp(left / SECS, 0, 1);
        tfill.style.width = (f * 100).toFixed(1) + '%';
        tbar.classList.toggle('g-tbar-low', left <= 5);
        var s = Math.max(0, Math.ceil(left));
        if (s !== lastSec) {
          lastSec = s;
          tnum.textContent = String(s);
          if (s <= 3 && s > 0) { api.sfx('tick'); api.anim(tnum, 'g-tickpop', 300); }
        }
      }

      function loop() {
        api.raf(function () {
          if (locked) return;
          var left = SECS - (now() - t0) / 1000;
          if (left <= 0) { setTimer(0); answer(-1); return; }
          setTimer(left);
          loop();
        });
      }

      function show() {
        var q = queue[i];
        var hadFocus = wrap.contains(document.activeElement);
        api.setProgress('Turn ' + (i + 1));
        qEl.textContent = q.q;
        api.anim(qEl, 'g-qin', 500);
        opts.textContent = '';
        fb.textContent = '';
        fb.classList.remove('g-show');
        current = q.o.map(function (o, k) {
          var b = button('g-opt');
          b.appendChild(el('span', 'g-opt-k', String(k + 1)));
          b.appendChild(el('span', 'g-opt-t', o));
          api.on(b, 'click', function () { answer(k); });
          opts.appendChild(b);
          return b;
        });
        if (hadFocus) api.focus();
        locked = false;
        t0 = now();
        lastSec = -1;
        setTimer(SECS);
        loop();
      }

      function shoot(fromHero) {
        var a = api.pos(fromHero ? api.hero : api.foe);
        var b = api.pos(fromHero ? api.foe : api.hero);
        var s = el('div', 'g-shot ' + (fromHero ? 'g-shot-hero' : 'g-shot-foe'));
        s.style.left = a.x + 'px';
        s.style.top = a.y + 'px';
        api.fx.appendChild(s);
        api.sfx('whoosh');
        return new Promise(function (resolve) {
          if (RM) { removeNode(s); resolve(); return; }
          api.raf(function () {
            api.raf(function () {
              s.style.transform = 'translate(' + (b.x - a.x).toFixed(1) + 'px,' + (b.y - a.y).toFixed(1) + 'px) scale(1.25)';
            });
          });
          api.after(420, function () {
            removeNode(s);
            var burst = el('div', 'g-impact ' + (fromHero ? 'g-impact-hero' : 'g-impact-foe'));
            burst.style.left = b.x + 'px';
            burst.style.top = b.y + 'px';
            api.fx.appendChild(burst);
            api.after(600, function () { removeNode(burst); });
            resolve();
          });
        });
      }

      function beam() {
        var a = api.pos(api.hero), b = api.pos(api.foe);
        var dx = b.x - a.x, dy = b.y - a.y;
        var len = Math.sqrt(dx * dx + dy * dy);
        var ang = Math.atan2(dy, dx) * 180 / Math.PI;
        var outer = el('div', 'g-beam');
        outer.style.left = a.x + 'px';
        outer.style.top = a.y + 'px';
        outer.style.width = len.toFixed(1) + 'px';
        outer.style.transform = 'rotate(' + ang.toFixed(2) + 'deg)';
        outer.appendChild(el('div', 'g-beam-core'));
        api.fx.appendChild(outer);
        api.sfx('whoosh');
        return api.wait(RM ? 60 : 520).then(function () {
          api.after(600, function () { removeNode(outer); });
        });
      }

      function answer(k) {
        if (locked) return;
        locked = true;
        asked++;
        var q = queue[i];
        var left = Math.max(0, SECS - (now() - t0) / 1000);
        var ok = k === q.a;
        current.forEach(function (b, j) {
          b.classList.add('g-opt-done');
          b.setAttribute('aria-disabled', 'true');
          if (j === q.a) b.classList.add('g-opt-right');
          else if (j === k) b.classList.add('g-opt-wrong');
          else b.classList.add('g-opt-dim');
        });
        review.push({ q: q.q, a: q.o[q.a], why: q.e, ok: ok, note: ok ? '' : (k < 0 ? 'Time ran out' : 'You chose: ' + q.o[k]) });
        if (ok) { correct++; heroAttack(left); }
        else foeAttack(k);
      }

      function heroAttack(left) {
        var crit = left >= SECS - 8;
        var dmg = crit ? 20 : 15;
        var finishing = foeHp - dmg <= 0;
        api.anim(api.hero, 'g-attack', 520);
        var hit;
        if (finishing) {
          api.banner(ctx.cmd, 'Finishing move');
          api.hero.classList.add('g-power');
          hit = api.wait(RM ? 200 : 800).then(beam);
        } else {
          hit = shoot(true);
        }
        hit.then(function () {
          foeHp = Math.max(0, foeHp - dmg);
          api.setFoeHp(foeHp / 100);
          api.good(crit ? 150 : 100, api.foe, { hp: false });
          api.floatText((crit ? 'Critical -' : '-') + dmg, api.foe, 'g-float-dmg' + (crit ? ' g-float-crit' : ''));
          if (foeHp <= 0) {
            endBattle(true);
            return;
          }
          api.after(RM ? 500 : 1000, nextQ);
        });
      }

      function foeAttack(k) {
        var q = queue[i];
        if (k >= 0) api.anim(current[k], 'g-shake-x', 450);
        api.anim(api.foe, 'g-attack', 520);
        shoot(false).then(function () {
          heroHp = Math.max(0, heroHp - HERO_DMG);
          api.setHeroHp(heroHp / 100);
          api.bad();
          api.anim(api.hero, 'g-hurt', 600);
          api.floatText('-' + HERO_DMG, api.hero, 'g-float-dmg g-float-bad');
          fb.textContent = '';
          var v = el('div', 'g-why-verdict g-bad');
          v.appendChild(iconEl('cross'));
          v.appendChild(el('span', null, k < 0 ? 'Time up! The Glitchling strikes.' : 'The Glitchling strikes back!'));
          fb.appendChild(v);
          fb.appendChild(el('p', 'g-why-ans', 'Correct answer: ' + q.o[q.a]));
          if (q.e) fb.appendChild(el('p', 'g-why-t', q.e));
          var nb = button('g-btn g-btn-primary');
          nb.appendChild(el('span', null, heroHp <= 0 ? 'See result' : 'Continue'));
          nb.appendChild(iconEl('next'));
          var pressed = false;
          api.on(nb, 'click', function () {
            if (pressed) return;
            pressed = true;
            nb.classList.add('g-off');
            if (heroHp <= 0) { api.focus(); endBattle(false); }
            else nextQ();
          });
          fb.appendChild(nb);
          fb.classList.add('g-show');
          api.after(RM ? 0 : 300, function () { focusNoScroll(nb); });
        });
      }

      function nextQ() {
        i++;
        if (i >= queue.length) {
          endBattle(foeHp <= 0);
          return;
        }
        show();
      }

      function endBattle(won) {
        locked = true;
        if (!won) api.hero.classList.add('g-ko');
        var stars = won ? (heroHp >= 75 ? 3 : heroHp >= 50 ? 2 : 1) : 1;
        api.end({
          won: won, finisher: won, score: correct, max: asked, stars: stars, review: review,
          title: won ? 'Victory! The Glitchling is destroyed' : 'The Glitchling escaped this time',
          againLabel: won ? 'Battle again' : 'Retry battle',
          scoreLabel: 'correct answers',
          stats: [[ctx.vedyon.name + ' HP', heroHp + '%']]
        });
      }

      api.onKey(function (e) {
        if (locked) return;
        var k = '1234'.indexOf(e.key);
        if (k >= 0 && k < current.length) { e.preventDefault(); answer(k); }
      });

      show();
    }
  };

  /* ------------------------------------------------------------------ */
  /* Mount: start screen, play, end screen                               */
  /* ------------------------------------------------------------------ */

  function mount(host, game, ctxIn) {
    var ctx = normCtx(ctxIn);
    game = game || {};
    var type = str(game.type);
    var def = Object.prototype.hasOwnProperty.call(GAMES, type) ? GAMES[type] : null;
    var root = el('div', 'g-root');
    var scope = null;
    var ghosts = [];
    var destroyed = false;
    if (host) host.appendChild(root);

    function fresh() {
      if (scope) scope.clear();
      scope = new Scope();
      ghosts.slice().forEach(removeNode);
      ghosts.length = 0;
      root.className = 'g-root' + (RM ? ' g-rm' : '') + (def ? ' g-t-' + type : '');
      root.textContent = '';
      return scope;
    }

    function showUnknown() {
      fresh();
      var box = el('div', 'g-start');
      box.appendChild(el('h2', 'g-title', 'Game coming soon'));
      box.appendChild(el('p', 'g-intro', 'This game type is not available yet.'));
      root.appendChild(box);
    }

    function showStart() {
      var sc = fresh();
      var wrap = el('div', 'g-start');
      var vs = el('div', 'g-vs');
      var sideA = el('div', 'g-vs-side');
      sideA.appendChild(heroNode(ctx, sc, 'g-hero-big'));
      sideA.appendChild(el('div', 'g-vs-name', ctx.vedyon.name));
      var sideB = el('div', 'g-vs-side');
      sideB.appendChild(foeNode('g-foe-big'));
      sideB.appendChild(el('div', 'g-vs-name', 'Glitchling'));
      vs.appendChild(sideA);
      vs.appendChild(el('div', 'g-vs-badge', 'VS'));
      vs.appendChild(sideB);
      wrap.appendChild(vs);
      wrap.appendChild(el('div', 'g-tag', def.label));
      wrap.appendChild(el('h2', 'g-title', str(game.title) || def.label));
      if (game.intro) wrap.appendChild(el('p', 'g-intro', str(game.intro)));
      if (ctx.myth && type !== 'battle') {
        var m = el('div', 'g-myth');
        m.appendChild(el('span', 'g-myth-lbl', 'Glitchling rumour'));
        m.appendChild(el('span', 'g-myth-t', ctx.myth));
        wrap.appendChild(m);
      }
      var how = el('div', 'g-how');
      how.appendChild(iconEl('target'));
      how.appendChild(el('span', null, def.how));
      wrap.appendChild(how);
      var meta = def.meta(game, ctx);
      if (meta) wrap.appendChild(el('div', 'g-meta', meta));
      var ok = def.valid(game, ctx);
      var start = button('g-btn g-btn-primary g-btn-big');
      start.appendChild(iconEl('play'));
      start.appendChild(el('span', null, ok ? 'Start' : 'No questions yet'));
      if (!ok) start.disabled = true;
      sc.on(start, 'click', function () { ctx.sfx.click(); startRun(); });
      wrap.appendChild(start);
      root.appendChild(wrap);
    }

    function startRun() {
      var sc = fresh();
      var api = makeArena(root, sc, ctx, game, def, showEnd, ghosts);
      try {
        def.play(api, game, ctx);
      } catch (e) {
        if (window.console) console.error(e);
        api.stage.textContent = '';
        api.stage.appendChild(el('p', 'g-intro', 'Something went wrong while loading this game.'));
      }
      api.focus();
    }

    function addStat(box, value, label) {
      var s = el('div', 'g-stat');
      s.appendChild(el('div', 'g-stat-v', value));
      s.appendChild(el('div', 'g-stat-l', label));
      box.appendChild(s);
    }

    function showEnd(res) {
      if (destroyed) return;
      var sc = fresh();
      ctx.onDone(res.score, res.max);
      var wrap = el('div', 'g-end ' + (res.won ? 'g-end-won' : 'g-end-lost'));
      var top = el('div', 'g-end-top');
      top.appendChild(heroNode(ctx, sc, 'g-hero-big' + (res.won ? ' g-power' : '')));
      if (!res.won) top.appendChild(foeNode('g-foe-big g-laugh'));
      wrap.appendChild(top);
      if (res.won) {
        var b = el('div', 'g-cmd g-cmd-static');
        b.appendChild(el('div', 'g-cmd-sub', 'Command'));
        b.appendChild(el('div', 'g-cmd-text', ctx.cmd));
        wrap.appendChild(b);
      }
      wrap.appendChild(el('h2', 'g-title', res.title || (res.won ? 'Case cracked! Glitchling destroyed' : 'The Glitchling got away')));
      var stars = el('div', 'g-stars-wrap');
      stars.innerHTML = starsSVG(res.stars);
      wrap.appendChild(stars);
      var stats = el('div', 'g-stats');
      addStat(stats, res.score + ' / ' + res.max, res.scoreLabel || 'correct');
      addStat(stats, String(res.points || 0), 'points');
      if (res.bestCombo > 1) addStat(stats, 'x' + res.bestCombo, 'best combo');
      list(res.stats).forEach(function (s) { addStat(stats, str(s[1]), str(s[0])); });
      wrap.appendChild(stats);
      var acts = el('div', 'g-actions');
      var again = button('g-btn g-btn-primary');
      again.appendChild(iconEl('retry'));
      again.appendChild(el('span', null, res.againLabel || 'Play again'));
      sc.on(again, 'click', function () { ctx.sfx.click(); startRun(); });
      var back = button('g-btn g-btn-ghost');
      back.appendChild(iconEl('back'));
      back.appendChild(el('span', null, 'Start screen'));
      sc.on(back, 'click', function () { ctx.sfx.click(); showStart(); });
      acts.appendChild(again);
      acts.appendChild(back);
      wrap.appendChild(acts);
      var review = list(res.review);
      if (review.length) {
        wrap.appendChild(el('h3', 'g-rv-h', 'Case review'));
        if (res.note) wrap.appendChild(el('p', 'g-rv-top', res.note));
        var ul = el('ul', 'g-review');
        review.forEach(function (r) {
          var li = el('li', 'g-rv ' + (r.ok ? 'g-rv-ok' : 'g-rv-no'));
          li.appendChild(iconEl(r.ok ? 'check' : 'cross', 'g-rv-ico'));
          var body = el('div', 'g-rv-b');
          body.appendChild(el('div', 'g-rv-q', r.q));
          if (r.a) body.appendChild(el('div', 'g-rv-a', r.a));
          if (r.note) body.appendChild(el('div', 'g-rv-note', r.note));
          if (r.why) body.appendChild(el('div', 'g-rv-why', r.why));
          li.appendChild(body);
          ul.appendChild(li);
        });
        wrap.appendChild(ul);
      }
      root.appendChild(wrap);
      focusNoScroll(again);
      try {
        var rr = root.getBoundingClientRect();
        if (rr.top < 0 && root.scrollIntoView) root.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
      } catch (e) { /* ignore */ }
    }

    if (def) showStart(); else showUnknown();

    return {
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        if (scope) scope.clear();
        ghosts.slice().forEach(removeNode);
        ghosts.length = 0;
        removeNode(root);
      }
    };
  }

  window.SDGames = { mount: mount };
})();
