/* VEDYA floating WhatsApp button + Know-Your-Level pop-up for first-time visitors.
   Add to any page with: <script src="vedya-float.js" defer></script> (use ../vedya-float.js from sub-folders). */
(function () {
  var WA = '918010996985';
  var MSG = 'Hi VEDYA! I visited your website and would like to know more about your classes.';
  var me = document.currentScript || document.querySelector('script[src*="vedya-float.js"]');
  var base = me ? me.src.replace(/vedya-float\.js.*$/, '') : '';
  var KYL = base + 'assessment/index.html';
  var KEY = 'vedya_kyl_popup_seen';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '' +
    '.vf-wa{position:fixed;right:18px;bottom:18px;z-index:80;display:flex;align-items:center;gap:10px;text-decoration:none;font-family:Inter,system-ui,sans-serif}' +
    '.vf-wa-ic{position:relative;width:60px;height:60px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(21,128,61,.38);transition:transform .2s}' +
    '.vf-wa:hover .vf-wa-ic{transform:scale(1.07)}' +
    '.vf-wa-ic::before{content:"";position:absolute;inset:0;border-radius:50%;background:#25D366;opacity:.55;animation:vfRing 2.4s ease-out infinite;z-index:-1}' +
    '.vf-wa-lb{background:#fff;color:#0B1B4D;font-weight:600;font-size:14px;padding:10px 14px;border-radius:14px;box-shadow:0 8px 22px rgba(11,27,77,.18);white-space:nowrap}' +
    '.vf-wa-lb b{display:block;font-size:12px;font-weight:600;color:#15803D}' +
    '@keyframes vfRing{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.6);opacity:0}}' +
    '@media (max-width:640px){.vf-wa-lb{display:none}.vf-wa{right:14px;bottom:14px}.vf-wa-ic{width:56px;height:56px}}' +
    '.vf-ov{position:fixed;inset:0;z-index:95;background:rgba(7,18,56,.55);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .35s}' +
    '.vf-ov.on{opacity:1}' +
    '.vf-pop{position:relative;width:min(420px,100%);background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 30px 70px rgba(7,18,56,.4);font-family:Inter,system-ui,sans-serif;transform:translateY(24px) scale(.97);transition:transform .4s cubic-bezier(.2,.8,.2,1)}' +
    '.vf-ov.on .vf-pop{transform:none}' +
    '.vf-top{background:linear-gradient(120deg,#1D4ED8,#06B6D4 55%,#7C3AED);color:#fff;padding:22px 22px 18px}' +
    '.vf-top small{display:inline-block;font-size:12px;font-weight:700;background:rgba(255,255,255,.22);border-radius:999px;padding:4px 11px}' +
    '.vf-top h2{margin:10px 0 4px;font-family:Poppins,sans-serif;font-size:25px;line-height:1.15}' +
    '.vf-top p{margin:0;font-size:15px;opacity:.95}' +
    '.vf-b{padding:18px 22px 20px}' +
    '.vf-b ol{margin:0 0 16px;padding:0;list-style:none;display:flex;flex-direction:column;gap:9px;font-size:14.5px;color:#3A4A6B}' +
    '.vf-b li{display:flex;gap:10px;align-items:flex-start}' +
    '.vf-b li i{flex:none;width:24px;height:24px;border-radius:50%;background:#EAF0FF;color:#1D4ED8;font:700 12px/24px Poppins,sans-serif;text-align:center;font-style:normal}' +
    '.vf-go{display:block;text-align:center;background:#1D4ED8;color:#fff!important;border-radius:999px;padding:14px;font-weight:700;font-size:16px;text-decoration:none;box-shadow:0 10px 22px rgba(29,78,216,.3)}' +
    '.vf-later{display:block;width:100%;margin-top:8px;background:none;border:0;color:#3A4A6B;font:500 14px Inter,sans-serif;padding:10px;cursor:pointer}' +
    '.vf-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.25);color:#fff;font-size:20px;cursor:pointer}' +
    '.vf-x:focus-visible,.vf-go:focus-visible,.vf-later:focus-visible,.vf-wa:focus-visible{outline:3px solid #F59E0B;outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.vf-wa-ic::before{animation:none}.vf-ov,.vf-pop{transition:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* WhatsApp button */
  var wa = document.createElement('a');
  wa.className = 'vf-wa';
  wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(MSG);
  wa.target = '_blank'; wa.rel = 'noopener';
  wa.setAttribute('aria-label', 'Chat with VEDYA on WhatsApp');
  wa.innerHTML = '<span class="vf-wa-lb"><b>We reply fast</b>Chat on WhatsApp</span><span class="vf-wa-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></span>';
  document.body.appendChild(wa);

  /* Know-Your-Level pop-up: first visit only */
  var seen = false;
  try { seen = !!localStorage.getItem(KEY); } catch (e) {}
  if (seen) return;
  var shown = false, ov = null, lastFocus = null;
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
  function close() {
    if (!ov) return; ov.classList.remove('on');
    var o = ov; ov = null; setTimeout(function () { o.remove(); }, RM ? 0 : 350);
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
  function show() {
    if (shown) return;
    var h = location.hash.replace('#', '');
    if (h && h !== 'home' && h !== 'top') return; /* not on inner sections of the home page */
    shown = true; remember(); lastFocus = document.activeElement;
    ov = document.createElement('div'); ov.className = 'vf-ov';
    ov.innerHTML = '<div class="vf-pop" role="dialog" aria-modal="true" aria-labelledby="vf-h">' +
      '<div class="vf-top"><small>New here? It\'s 100% free</small><h2 id="vf-h">Know Your Level</h2><p>Find out exactly where your child stands, in 15 to 35 minutes.</p>' +
      '<button type="button" class="vf-x" aria-label="Close">×</button></div>' +
      '<div class="vf-b"><ol><li><i>1</i><span>Register with student and parent details</span></li><li><i>2</i><span>Take a timed test: Classes 6–12, NEET and JEE, every board</span></li><li><i>3</i><span>Submit and get an instant report</span></li><li><i>4</i><span>Book a free counselling call with a VEDYA mentor</span></li></ol>' +
      '<a class="vf-go" href="' + KYL + '">Take the free assessment →</a><button type="button" class="vf-later">Maybe later</button></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.vf-x').onclick = close;
    ov.querySelector('.vf-later').onclick = close;
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (ov) ov.classList.add('on'); }); });
    ov.querySelector('.vf-go').focus();
  }
  setTimeout(show, 8000);
  window.addEventListener('scroll', function onS() {
    var d = document.documentElement, p = (window.scrollY || d.scrollTop) / Math.max(1, d.scrollHeight - innerHeight);
    if (p > 0.35) { window.removeEventListener('scroll', onS); show(); }
  }, { passive: true });
})();
