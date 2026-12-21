/* VEDYA · Continue with Google helper.
   Loaded by every page that has a "Continue with Google" button (Maths Mysteries, portal, admin).
   1. Google does not allow its sign-in inside app browsers (WhatsApp, Instagram, Facebook and
      other apps that open links inside themselves). It shows "403 disallowed_useragent".
      We spot those browsers and show the student how to open the page in Chrome or Safari.
   2. Clear messages when Google sign-in is not switched on in Firebase yet.
   3. Always lets the student pick which Google account to use (shared family phones). */
(function(){
var ua=navigator.userAgent||'';
var standalone=false;try{standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}catch(e){}
var android=/Android/i.test(ua);
var ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
var APPS=[['WhatsApp',/WhatsApp/i],['Instagram',/Instagram/i],['Facebook',/FBAN|FBAV|FB_IAB|FBIOS|FB4A/i],['Messenger',/Messenger|Orca-Android/i],
 ['LinkedIn',/LinkedInApp/i],['Snapchat',/Snapchat/i],['Telegram',/Telegram/i],['X',/Twitter/i],['Line',/Line\//i],['WeChat',/MicroMessenger/i]];
var app='';for(var i=0;i<APPS.length;i++){if(APPS[i][1].test(ua)){app=APPS[i][0];break;}}
var androidWv=android&&/; wv\)/.test(ua);
var iosWv=ios&&/AppleWebKit/.test(ua)&&!/Safari\//.test(ua);
var inApp=!standalone&&(!!app||androidWv||iosWv);

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function chromeLink(){var l=location;return 'intent://'+l.host+l.pathname+l.search+l.hash+'#Intent;scheme=https;package=com.android.chrome;end';}

var MSG={
 'auth/operation-not-allowed':'Google sign-in is being switched on for VEDYA. For now, use your email and password, or try Google again a little later.',
 'auth/unauthorized-domain':'Google sign-in is being set up for this website. For now, use your email and password, or try Google again a little later.',
 'auth/admin-restricted-operation':'Google sign-in is being switched on for VEDYA. For now, use your email and password.',
 'auth/cancelled-popup-request':'The Google window was closed. Try again.',
 'auth/popup-closed-by-user':'The Google window was closed. Try again.',
 'auth/popup-blocked':'Your browser blocked the Google window. Allow pop-ups for vedya.live and try again.',
 'auth/account-exists-with-different-credential':'This email already has a VEDYA account with a password. Log in with your email and password.',
 'auth/user-disabled':'This account has been paused. Please contact VEDYA.',
 'auth/network-request-failed':'No internet connection. Check it and try again.'
};
var BROWSER_CODES={'auth/operation-not-supported-in-this-environment':1,'auth/web-storage-unsupported':1};

var VG={
 inApp:inApp,
 app:app,
 /* Google provider that always shows the account chooser */
 provider:function(A){var p=new A.GoogleAuthProvider();try{p.setCustomParameters({prompt:'select_account'});}catch(e){}return p;},
 /* friendly text for a Firebase error code, or '' if we have none */
 text:function(e){var c=(e&&e.code)||'';return MSG[c]||'';},
 /* error to throw when Google sign-in cannot work in this browser */
 err:function(){var e=new Error('Google sign-in does not work inside '+(app||'this app')+'. Open this page in Chrome or Safari.');e.code='vedya/in-app';e.vg=true;return e;},
 /* run before signInWithPopup */
 guard:function(){if(inApp)throw VG.err();},
 /* true if the error means "open in a real browser" */
 isBrowserProblem:function(e){return !!(e&&(e.vg||BROWSER_CODES[e.code]));},
 /* show the "open in Chrome / Safari" box inside an element (the page's error line) */
 show:function(el){if(!el)return;
  var where=app?'You opened this page inside '+esc(app)+'.':'You opened this page inside an app.';
  var how=android?'Tap Open in Chrome below, then tap Continue with Google again.':ios?'Tap the menu (the three dots or the share button) and choose Open in Safari, or copy the link and paste it in Safari.':'Copy the link and open it in Chrome or Safari.';
  el.innerHTML='<div class="vg-box" style="text-align:left;background:#FFF7ED;border:1px solid #FDBA74;color:#7C2D12;border-radius:12px;padding:12px 14px;font-weight:500;font-size:14px;line-height:1.45;margin-top:4px">'+
   '<b style="display:block;margin-bottom:4px">Google sign-in needs Chrome or Safari</b>'+where+' Google does not allow sign-in from here. '+how+
   '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'+
   (android?'<a href="'+esc(chromeLink())+'" style="display:inline-block;background:#1D4ED8;color:#fff;border-radius:10px;padding:8px 14px;text-decoration:none;font-weight:600">Open in Chrome</a>':'')+
   '<button type="button" class="vg-copy" style="background:#fff;color:#1D4ED8;border:1px solid #BFD0FF;border-radius:10px;padding:8px 14px;font-weight:600;cursor:pointer">Copy link</button></div>'+
   '<span style="display:block;margin-top:8px;color:#9A3412">You can also log in here with your email and password.</span></div>';
  var b=el.querySelector('.vg-copy');if(b)b.onclick=function(){var u=location.href;
   var done=function(){b.textContent='Link copied';};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,function(){window.prompt('Copy this link:',u);});else window.prompt('Copy this link:',u);};
 },
 /* handle an error from a Google sign-in: shows the box or the message. Returns the text shown. */
 fail:function(el,e,fallback){if(VG.isBrowserProblem(e)){VG.show(el);return '';}
  var t=VG.text(e)||fallback||(e&&e.message)||'Could not sign in. Please try again.';if(el){el.textContent=t;}return t;}
};
window.VG=VG;
})();
