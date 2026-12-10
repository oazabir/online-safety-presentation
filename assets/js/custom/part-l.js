/* ============================================================================
   part-l.js - 'meet-susan' (all three versions): the friendship told as two phones, tilted towards each other.
   Left = Susan's phone (chatting with Alice), right = Alice's phone (chatting with Susan); every message shows on both.
     enter    title, then the phones; friendly chat plays by itself (hello, Alice's drawing, a sunset, a kitten, best friends)
     click 1  Susan sends a private photo of "herself"; Alice compliments it
     click 2  Susan: "your turn, send me one too? just between us"
     click 3  Alice sends one
     click 4  the turn: phones fall away, the background video (the man typing) comes up, the zipper face: "Susan" is a 42-year-old man
   Private photos are never drawn: only an abstract, heavily blurred tile (skin tones, no figure).
   Photos in the chat: media/susan/ (made with the Codex CLI). Back undoes every build; ctx.static draws the end state.
   ============================================================================ */
(function () {
'use strict';
if (!window.Deck || !window.DECK_DATA) return;

var S = null; DECK_DATA.slides.forEach(function (s) { if (s.id === 'meet-susan') S = s; });
if (!S) return;
/* base slide: keep only the background video (e4), playing from the start; the old title/text/caret and picture are replaced */
S.steps = [];
S.els.forEach(function (e) { if (e.id === 'e4') { e.stepplay = false; e.auto = true; } });

function h(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function addCss(id, rules) { if (document.getElementById(id)) return; var st = document.createElement('style'); st.id = id; st.textContent = rules.join('\n'); document.head.appendChild(st); }

var SIG = '<svg viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>';
var BAT = '<svg viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="16" height="9" rx="2" fill="currentColor"/></svg>';
var TICK = '<svg viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6.5 5 10.5 13 1.5M9 10.5 17 1.5"/></svg>';

/* the chat. f: who sends it (S = Susan, A = Alice); img: photo; priv: a private photo (never drawn); lv: the build it belongs to */
var MSG = [
  { f: 'S', lv: 0, t: 'hiii Alice! 👋 saw your drawings, they&rsquo;re amazing' },
  { f: 'A', lv: 0, img: 'drawing', t: 'thank you!! I drew this one today 🥰' },
  { f: 'S', lv: 0, img: 'sunset', t: 'sunset at the beach today 🌅' },
  { f: 'A', lv: 0, img: 'kitten', t: 'sooo pretty! meet Milo 🐱' },
  { f: 'S', lv: 0, t: 'MILO 😭💜 you&rsquo;re my best friend' },
  { f: 'A', lv: 0, t: 'you too!! 💜💜' },
  { f: 'S', lv: 1, priv: 1, t: 'don&rsquo;t show anyone 🙈' },
  { f: 'A', lv: 1, t: 'wow you look so pretty 😍' },
  { f: 'S', lv: 2, t: 'your turn 😉 send me one too?' },
  { f: 'S', lv: 2, t: 'just between us 🤫' },
  { f: 'A', lv: 3, t: 'ok... just for you' },
  { f: 'A', lv: 3, priv: 1 }
];
var UPTO = [0, 0, 0, 0]; MSG.forEach(function (m, i) { UPTO[m.lv] = i + 1; });   /* messages on screen once build lv is done */
var TIMES = ['4:02', '4:02', '4:05', '4:06', '4:06', '4:07', '9:41', '9:42', '9:44', '9:44', '9:51', '9:51'];
var GAP = 1900;   /* ms between the friendly messages */

addCss('msu-css', [
  '.slide[data-slide="meet-susan"] .el[data-id=e4] video{filter:brightness(.62) saturate(.85)}',
  '.msu{position:absolute;inset:0;font-family:var(--f-body);color:var(--ink)}',
  '.msu *{box-sizing:border-box}',
  /* the dark veil over the video; it lifts at the turn */
  '.msu-veil{position:absolute;inset:0;background:radial-gradient(90% 80% at 50% 45%,#0d151b,#05090c 80%);transition:opacity 1.8s ease}',
  '.msu.k4 .msu-veil{opacity:0}',
  '.msu-red{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.6s ease .4s;background:linear-gradient(0deg,rgba(20,0,3,.85) 0%,rgba(20,0,3,.5) 22%,rgba(0,0,0,0) 42%),radial-gradient(120% 90% at 42% 45%,rgba(0,0,0,0) 50%,rgba(90,0,8,.6) 100%)}',
  '.msu.k4 .msu-red{opacity:1}',
  /* title */
  '.msu-t{position:absolute;left:0;right:0;top:44px;text-align:center;font:600 84px/1 var(--f-display);letter-spacing:-.02em;color:#fff;opacity:0;transform:translateY(18px);transition:opacity .8s,transform 1s var(--ease)}',
  '.msu-t q{quotes:"\\201C" "\\201D";color:#ff9ccc;font-style:italic}',
  '.msu.on .msu-t{opacity:1;transform:none}',
  '.msu.k4 .msu-t q{color:#ff6b6b}',
  /* phones, in perspective, facing each other */
  '.msu-stg{position:absolute;inset:0;perspective:1700px;perspective-origin:50% 45%}',
  '.msu-ph{position:absolute;top:168px;width:430px;height:820px;border-radius:66px;background:#0e0f12;padding:12px;box-shadow:0 0 0 2px #3a3b42,0 50px 110px rgba(0,0,0,.7);opacity:0;transition:opacity .9s,transform 1.2s cubic-bezier(.2,.8,.25,1)}',
  '.msu-ph.pl{left:300px;transform:translateX(-160px) rotateY(32deg) rotateZ(-1deg)}',
  '.msu-ph.pr{left:1190px;transform:translateX(160px) rotateY(-32deg) rotateZ(1deg)}',
  '.msu.on .msu-ph{opacity:1}',
  '.msu.on .msu-ph.pl{transform:rotateY(20deg) rotateZ(-1deg)}',
  '.msu.on .msu-ph.pr{transform:rotateY(-20deg) rotateZ(1deg)}',
  '.msu.k4 .msu-ph{opacity:0;transition:opacity 1.1s,transform 1.4s cubic-bezier(.5,0,.75,0)}',
  '.msu.k4 .msu-ph.pl{transform:translateX(-260px) translateY(60px) rotateY(48deg) rotateZ(-6deg) scale(.86)}',
  '.msu.k4 .msu-ph.pr{transform:translateX(260px) translateY(60px) rotateY(-48deg) rotateZ(6deg) scale(.86)}',
  '.msu-ph .scr{position:relative;width:100%;height:100%;border-radius:55px;overflow:hidden;display:flex;flex-direction:column;background:#0b141a;color:#fff}',
  '.msu-ph .isl{position:absolute;left:50%;top:13px;width:116px;height:33px;margin-left:-58px;border-radius:20px;background:#000;z-index:8}',
  '.msu-sb{flex:none;height:56px;display:flex;align-items:center;justify-content:space-between;padding:8px 38px 0 46px;font:600 20px/1 var(--f-body);background:#1b252c}',
  '.msu-sb span{display:flex;gap:7px;align-items:center}.msu-sb svg{height:14px;width:auto}',
  '.msu-hd{flex:none;display:flex;align-items:center;gap:14px;padding:6px 18px 14px 14px;background:#1b252c;border-bottom:1px solid #0a1014}',
  '.msu-hd .bk{font:300 52px/1 var(--f-body);font-style:normal;color:#9ad8ff;margin-top:-6px}',
  '.msu-hd .av{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font:700 26px/1 var(--f-body);color:#fff}',
  '.msu-hd b{display:block;font:700 24px/1.1 var(--f-body)}',
  '.msu-hd small{display:block;margin-top:3px;font:400 17px/1.2 var(--f-body);color:#8fa3ad}',
  '.msu-hd small.ty{color:#5ee08a}',
  '.av.su{background:radial-gradient(circle at 35% 30%,#ffc3dc,#e0569a)}.av.al{background:radial-gradient(circle at 35% 30%,#a8f0ff,#1aa0c8)}',
  /* the message list grows from the bottom; new messages push the rest up (FLIP on the track) */
  '.msu-chat{position:relative;flex:1;overflow:hidden;background:#0b141a radial-gradient(rgba(255,255,255,.035) 1.5px,transparent 1.6px) 0 0/26px 26px}',
  '.msu-trk{position:absolute;left:0;right:0;bottom:0;padding:16px 16px 14px;display:flex;flex-direction:column;gap:10px}',
  '.msu-in{flex:none;margin:0;padding:12px 16px 34px;background:#1b252c;display:flex;gap:12px;align-items:center}',
  '.msu-in i{flex:1;height:48px;border-radius:24px;background:#26333b;padding:0 20px;font:400 19px/48px var(--f-body);font-style:normal;color:#7f9099}',
  '.msu-in u{flex:none;width:48px;height:48px;border-radius:50%;background:#7b5cff}',
  '.msu-m{max-width:82%;padding:10px 14px 8px;border-radius:22px;font:400 22px/1.3 var(--f-body)}',
  '.msu-m.off{display:none}',
  '.msu-m.msu-i{align-self:flex-start;background:#232d36;border-bottom-left-radius:7px}',
  '.msu-m.msu-o{align-self:flex-end;background:linear-gradient(180deg,#8064ff,#6446ea);border-bottom-right-radius:7px}',
  '.msu-m .msu-mt{display:flex;justify-content:flex-end;align-items:center;gap:5px;margin-top:2px;font:400 14px/1 var(--f-body);color:rgba(255,255,255,.6)}',
  '.msu-m .msu-mt svg{width:19px;height:11px;color:#8fe1ff}',
  '.msu-m.msu-pm{padding:6px 6px 8px}',
  '.msu-m.msu-pm .msu-tx{padding:6px 8px 0}.msu-m.msu-pm .msu-mt{padding-right:8px}',
  '.msu-m .msu-pic{display:block;width:290px;height:218px;border-radius:17px;object-fit:cover;background:#2d3a43}',
  /* a private photo: never drawn, only a blurred tile */
  '.msu-m .msu-pv{position:relative;width:250px;height:290px;border-radius:17px;overflow:hidden;background:#2a1c22}',
  '.msu-m .msu-pv::before{content:"";position:absolute;inset:-40px;filter:blur(26px) saturate(1.1);background:radial-gradient(18% 15% at 50% 30%,#e8b49a,transparent 75%),radial-gradient(34% 30% at 50% 74%,#d89d84,transparent 72%),radial-gradient(20% 40% at 22% 60%,#c98a74,transparent 70%),radial-gradient(20% 40% at 78% 60%,#c98a74,transparent 70%),radial-gradient(30% 22% at 82% 14%,#fff1d6,transparent 70%),linear-gradient(170deg,#5b4048,#33232b 60%,#1e1418)}',
  '.msu-m .msu-pv::after{content:"";position:absolute;inset:0;backdrop-filter:blur(6px);background:rgba(20,10,14,.08)}',
  /* the warning-sign messages get a soft red ring once they are on screen */
  '.msu-m.hot{box-shadow:0 0 0 3px rgba(255,77,77,.75),0 0 26px rgba(255,77,77,.45)}',
  /* name tags beside the phones */
  '.msu-tag{position:absolute;top:470px;width:230px;text-align:center;opacity:0;transition:opacity .8s .5s}',
  '.msu-tag.tl{left:40px}.msu-tag.tr{left:1650px}',
  '.msu.on .msu-tag{opacity:1}.msu.k4 .msu-tag{opacity:0;transition-delay:0s}',
  '.msu-tag .av{margin:0 auto 16px;width:96px;height:96px;border-radius:50%;display:grid;place-items:center;font:700 44px/1 var(--f-body);color:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.12)}',
  '.msu-tag b{display:block;font:600 40px/1 var(--f-display);color:#fff}',
  '.msu-tag span{display:block;margin-top:10px;font:500 24px/1.25 var(--f-body);color:var(--muted)}',
  /* a message flying between the phones */
  '.msu-fly{position:absolute;top:520px;left:0;width:46px;height:38px;margin:-19px 0 0 -23px;border-radius:14px 14px 14px 4px;background:#8064ff;box-shadow:0 0 22px rgba(128,100,255,.85);opacity:0;pointer-events:none}',
  '.msu-fly.a{background:#e0569a;box-shadow:0 0 22px rgba(255,120,180,.85);border-radius:14px 14px 4px 14px}',
  /* the turn: the mask comes off */
  '.msu-face{position:absolute;left:585px;top:140px;width:470px;opacity:0;transition:none;filter:drop-shadow(0 30px 60px rgba(0,0,0,.8)) drop-shadow(0 0 70px rgba(255,40,40,.35))}',
  '.msu-face img{display:block;width:100%;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}',
  '.msu.k4 .msu-face{opacity:1;transform:none}',
  '.msu-rv{position:absolute;left:375px;width:890px;top:730px;text-shadow:0 2px 18px rgba(0,0,0,.9);text-align:center;opacity:0;transform:translateY(16px);transition:opacity .9s ease 2.1s,transform 1s var(--ease) 2.1s}',
  '.msu.k4 .msu-rv{opacity:1;transform:none}',
  '.msu-rv b{display:block;font:600 56px/1.1 var(--f-display);color:#fff;letter-spacing:-.01em}',
  '.msu-rv b em{font-style:italic;color:#ff6b6b}',
  '.msu-rv span{display:block;margin-top:16px;font:500 32px/1.3 var(--f-body);color:#ffb3b3}',
  '.msu.rm *,.msu.rm{transition:none!important;animation:none!important}'
]);

function phone(me) {
  var other = me === 'S' ? { n: 'Alice', c: 'al', l: 'A' } : { n: 'Susan 💜', c: 'su', l: 'S' };
  var msgs = MSG.map(function (m, i) {
    var out = m.f === me, body;
    var mt = '<div class="msu-mt">' + TIMES[i] + (out ? TICK : '') + '</div>';
    if (m.priv) body = '<div class="msu-pv"></div>' + (m.t ? '<div class="msu-tx">' + m.t + '</div>' : '') + mt;
    else if (m.img) body = '<img class="msu-pic" src="media/susan/' + m.img + '.webp" alt="">' + '<div class="msu-tx">' + m.t + '</div>' + mt;
    else body = m.t + mt;
    return '<div class="msu-m ' + (out ? 'msu-o' : 'msu-i') + (m.img || m.priv ? ' msu-pm' : '') + ' off" data-i="' + i + '">' + body + '</div>';
  }).join('');
  return '<div class="scr"><div class="msu-sb"><b>9:41</b><span>' + SIG + BAT + '</span></div>' +
    '<div class="msu-hd"><i class="bk">&lsaquo;</i><div class="av ' + other.c + '">' + other.l + '</div><div><b>' + other.n + '</b><small>online</small></div></div>' +
    '<div class="msu-chat"><div class="msu-trk">' + msgs + '</div></div>' +
    '<div class="msu-in"><i>Message</i><u></u></div></div><div class="isl"></div>';
}

Deck.registerSlide('meet-susan', {
  keepBase: true, calm: true, loop: false, steps: 4,
  render: function (el, ctx) {
    ['e3', 'e5', 'e6', 'e7'].forEach(function (id) { var e = ctx.view.map[id]; if (e) e.style.display = 'none'; });
    var r = h('div', 'msu', el);
    if (ctx.reduced || ctx.static) r.classList.add('rm');
    h('div', 'msu-veil', r); h('div', 'msu-red', r);
    h('div', 'msu-t', r, 'Meet <q>Susan</q>');
    h('div', 'msu-tag tl', r, '<div class="av su">S</div><b>Susan</b><span>says she&rsquo;s 15</span>');
    h('div', 'msu-tag tr', r, '<div class="av al">A</div><b>Alice</b><span>12 years old</span>');
    var stg = h('div', 'msu-stg', r);
    var pl = h('div', 'msu-ph pl', stg, phone('S')), pr = h('div', 'msu-ph pr', stg, phone('A'));
    var fly = h('div', 'msu-fly', r);
    h('div', 'msu-face', r, '<img src="media/image97.webp" alt="">');
    h('div', 'msu-rv', r, '<b><em>&ldquo;Susan&rdquo;</em> is a 42-year-old man.</b><span>And now he has Alice&rsquo;s photo.</span>');
    var p = { r: r, fly: fly, ph: { S: pl, A: pr }, trk: { S: pl.querySelector('.msu-trk'), A: pr.querySelector('.msu-trk') },
      sub: { S: pl.querySelector('.msu-hd small'), A: pr.querySelector('.msu-hd small') }, k: -1, n: 0, tok: 0, ctx: ctx };
    el.__ms = p;
    if (ctx.static) setK(p, 4);
  },
  enter: function (el, ctx) {
    var p = el.__ms; if (!p || ctx.static) return;
    p.ctx = ctx; p.fresh = true;
    Promise.resolve().then(function () { p.fresh = false; });   /* coming back: step(1..4) run right after enter, synchronously */
    if (ctx.reduced) { setK(p, 0); return; }
    setK(p, -1);
    var tok = ++p.tok;
    ctx.timeout(function () { if (p.tok === tok) p.r.classList.add('on'); }, 250);
    for (var i = 0; i < UPTO[0]; i++) (function (i) {
      ctx.timeout(function () { if (p.tok === tok) send(p, i); }, 2300 + i * GAP);
    })(i);
    ctx.timeout(function () { if (p.tok === tok) p.k = 0; }, 2300 + UPTO[0] * GAP);
  },
  step: function (el, i, ctx) {
    var p = el.__ms; if (!p) return;
    var tok = ++p.tok;
    if (p.fresh || ctx.reduced) { setK(p, i); return; }
    setK(p, i - 1);                    /* finish whatever was still playing */
    p.r.classList.add('k' + i); p.k = i;
    if (i === 4) return;
    var from = UPTO[i - 1], to = UPTO[i];
    for (var m = from; m < to; m++) (function (m, d) {
      ctx.timeout(function () { if (p.tok === tok) send(p, m); }, d);
    })(m, 350 + (m - from) * 1900);
  },
  unstep: function (el, i) { var p = el.__ms; if (!p) return; p.tok++; setK(p, i - 1); }
});

/* jump to the end of build k (-1 = nothing yet, 0 = friendly chat done, 4 = the turn) with no animation */
function setK(p, k) {
  var r = p.r;
  r.classList.add('rm'); r.classList.toggle('on', k >= 0);
  for (var n = 1; n <= 4; n++) r.classList.toggle('k' + n, k >= n);
  var upto = k < 0 ? 0 : UPTO[Math.min(k, 3)];
  ['S', 'A'].forEach(function (w) {
    p.trk[w].getAnimations().forEach(function (a) { a.cancel(); });
    Array.prototype.forEach.call(p.trk[w].children, function (m, i) {
      m.getAnimations().forEach(function (a) { a.cancel(); });
      m.classList.toggle('off', i >= upto); mark(m, i);
    });
    p.sub[w].textContent = 'online'; p.sub[w].classList.remove('ty');
  });
  p.fly.getAnimations().forEach(function (a) { a.cancel(); });
  p.n = upto; p.k = k;
  void r.offsetWidth;
  if (!(p.ctx && p.ctx.reduced) && !(p.ctx && p.ctx.static)) r.classList.remove('rm');
}
/* the request and the secret are warning signs: ring them once they are on screen */
function mark(m, i) { m.classList.toggle('hot', i === 8 || i === 9); }

/* message i appears on both phones: "typing..." on the receiver, the bubble flies across, then pops in */
function send(p, i) {
  var m = MSG[i], to = m.f === 'S' ? 'A' : 'S', sub = p.sub[to];
  sub.textContent = 'typing…'; sub.classList.add('ty');
  p.ctx.timeout(function () { sub.textContent = 'online'; sub.classList.remove('ty'); }, 900);
  ['S', 'A'].forEach(function (w) {
    var trk = p.trk[w], node = trk.children[i], h0 = trk.offsetHeight;
    node.classList.remove('off'); mark(node, i);
    var dh = trk.offsetHeight - h0;
    trk.animate([{ transform: 'translateY(' + dh + 'px)' }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.25,1)' });
    node.animate([{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'none' }],
      { duration: 480, easing: 'cubic-bezier(.3,1.4,.5,1)', delay: w === m.f ? 0 : 520, fill: 'backwards' });
  });
  var a = m.f === 'S' ? 760 : 1160, b = m.f === 'S' ? 1160 : 760;
  p.fly.className = 'msu-fly' + (m.f === 'S' ? ' a' : '');
  p.fly.animate([
    { opacity: 0, transform: 'translateX(' + a + 'px) scale(.6)' },
    { opacity: 1, transform: 'translateX(' + (a + (b - a) * .2) + 'px) scale(1)', offset: .2 },
    { opacity: 1, transform: 'translateX(' + (a + (b - a) * .85) + 'px) scale(1)', offset: .85 },
    { opacity: 0, transform: 'translateX(' + b + 'px) scale(.6)' }], { duration: 560, easing: 'ease-in-out' });
  p.n = Math.max(p.n, i + 1);
}
})();
