/* ============================================================================
   part-m.js - 'musli-minecraft' (all three versions, after 'less-exciting-games'): a safer game to choose. The address
   kahf.to/mc in big bold type, and a 15 s screen recording of the musliMineCraft website (media/musli-minecraft.mp4, muted,
   looping) as large as the stage allows. Recorded with Playwright + Chrome screencast at 1920x1080 (scroll: home, places,
   the well mission, the drone attack, the seven missions).
   ============================================================================ */
(function () {
'use strict';
if (!window.Deck) return;
var SRC = 'media/musli-minecraft.mp4', POSTER = 'media/posters/musli-minecraft.jpg';
if (!document.getElementById('pm-css')) {
  var st = document.createElement('style'); st.id = 'pm-css';
  st.textContent = [
    '.pm{position:absolute;inset:0}',
    '.pm-u{position:absolute;left:0;right:0;top:22px;text-align:center;white-space:nowrap;font:800 116px/1 var(--f-body);letter-spacing:-.035em;color:#fff;',
    '  text-shadow:0 0 40px rgba(255,176,32,.35)}',
    '.pm-u em{font-style:normal;color:var(--amber)}',
    '.pm-u small{margin-right:34px;vertical-align:.42em;font:600 40px/1 var(--f-body);letter-spacing:0;color:var(--muted);text-shadow:none}',
    '.pm-v{position:absolute;left:146px;top:158px;width:1628px;height:916px;border-radius:22px;overflow:hidden;background:#000;',
    '  box-shadow:0 30px 80px rgba(0,0,0,.65),0 0 0 1.5px rgba(255,255,255,.16)}',
    '.pm-v video,.pm-v img{display:block;width:100%;height:100%;object-fit:cover}',
    '.pm.go .pm-v{animation:pm-in .9s cubic-bezier(.22,.8,.3,1) both}.pm.go .pm-u{animation:pm-u .8s cubic-bezier(.22,.8,.3,1) .15s both}',
    '@keyframes pm-in{from{opacity:0;transform:translateY(30px) scale(.97)}to{opacity:1;transform:none}}',
    '@keyframes pm-u{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:none}}',
    '.pm.static *,.pm.reduced *{animation:none!important}'
  ].join('\n');
  document.head.appendChild(st);
}
Deck.insertSlide({
  after: 'less-exciting-games', id: 'musli-minecraft', title: 'musliMineCraft: a safer game to play', section: 'treat',
  tr: { type: 'fade', ms: 800 }, calm: true, loop: false,
  render: function (el, ctx) {
    var r = document.createElement('div'); r.className = 'pm' + (ctx.static ? ' static' : '') + (ctx.reduced ? ' reduced' : ''); el.appendChild(r);
    r.innerHTML = '<div class="pm-u"><small>Play musliMineCraft free</small>kahf.to<em>/mc</em></div><div class="pm-v"></div>';
    var box = r.querySelector('.pm-v');
    if (ctx.static) { box.innerHTML = '<img src="' + POSTER + '" alt="The musliMineCraft website">'; return; }
    var v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.poster = POSTER; v.src = SRC;
    box.appendChild(v); el.__pm = { r: r, v: v };
  },
  enter: function (el, ctx) {
    var s = el.__pm; if (!s || ctx.static) return;
    if (!ctx.reduced) { s.r.classList.remove('go'); void s.r.offsetWidth; s.r.classList.add('go'); }
    try { s.v.currentTime = 0; } catch (e) {}
    var p = s.v.play(); if (p && p.catch) p.catch(function () {});
    ctx.onLeave(function () { s.v.pause(); });
  }
});
})();
