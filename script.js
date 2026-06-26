/* ─── LOADING SCREEN ─── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    loader.addEventListener('click', () => {
      loader.classList.add('hide');
    });
  }
});

/* ─── CONFIG ─── */
const EMOJIS   = ['🎂','🎉','🎈','💕','✨','🌸','🥂','🎊','💫','🌺','🦋','🎀','💖','🌟','🍰','🎁','😍','🥳'];
const CONF_CLR = ['#E91E8C','#FF6FA7','#FFB347','#C8A2C8','#FFD1DC','#2D1B69','#ffffff','#FF6B6B'];
const BALL_CLR = ['#E91E8C','#FF6FA7','#FFB347','#C8A2C8','#7B61FF','#FF6B6B'];
const ns       = 'http://www.w3.org/2000/svg';

/* ─── FLOATING EMOJIS ─── */
const emojiLayer = document.getElementById('emojiLayer');

function spawnEmoji() {
  const el = document.createElement('div');
  el.className = 'fe';
  el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  const sz  = 1.4 + Math.random() * 2.2;
  const dur = 7 + Math.random() * 9;
  el.style.cssText = `
    left:${Math.random()*100}vw;
    font-size:${sz}rem;
    animation-duration:${dur}s;
    animation-delay:${Math.random()*4}s;
  `;
  emojiLayer.appendChild(el);
  setTimeout(() => el.remove(), (dur + 4) * 1000);
}

for (let i = 0; i < 18; i++) setTimeout(spawnEmoji, i * 350);
setInterval(spawnEmoji, 1100);

/* ─── SVG CONFETTI ─── */
const confettiLayer = document.getElementById('confettiLayer');

function spawnConfetti() {
  const svg = document.createElementNS(ns, 'svg');
  const sz  = 7 + Math.random() * 13;
  svg.setAttribute('width',  sz);
  svg.setAttribute('height', sz);
  svg.setAttribute('viewBox','0 0 10 10');
  svg.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-15px;pointer-events:none;`;

  const color = CONF_CLR[Math.floor(Math.random() * CONF_CLR.length)];
  const r     = Math.random();
  let   shape;

  if (r < .33) {
    shape = document.createElementNS(ns, 'rect');
    shape.setAttribute('width','10'); shape.setAttribute('height','10'); shape.setAttribute('rx','1.5');
  } else if (r < .66) {
    shape = document.createElementNS(ns, 'circle');
    shape.setAttribute('cx','5'); shape.setAttribute('cy','5'); shape.setAttribute('r','5');
  } else {
    shape = document.createElementNS(ns, 'polygon');
    shape.setAttribute('points','5,0 10,9 0,9');
  }
  shape.setAttribute('fill', color);
  svg.appendChild(shape);
  confettiLayer.appendChild(svg);

  const xDrift = (Math.random() - .5) * 220;
  const rot    = (Math.random() - .5) * 750;
  const dur    = 3000 + Math.random() * 4500;

  svg.animate(
    [{ transform:'translate(0,-10px) rotate(0deg)',    opacity:1 },
     { transform:`translate(${xDrift}px,110vh) rotate(${rot}deg)`, opacity:0 }],
    { duration:dur, easing:'ease-in', fill:'forwards' }
  ).onfinish = () => svg.remove();
}

/* burst on load */
for (let i = 0; i < 80; i++) setTimeout(spawnConfetti, i * 55);
/* continuous trickle */
setInterval(spawnConfetti, 420);

/* ─── SVG BALLOONS ─── */
const balloonLayer = document.getElementById('balloonLayer');

function spawnBalloon() {
  const svg = document.createElementNS(ns, 'svg');
  const sz  = 44 + Math.random() * 42;
  svg.setAttribute('width',  sz);
  svg.setAttribute('height', sz * 1.35);
  svg.setAttribute('viewBox','0 0 60 82');
  svg.style.cssText = `position:fixed;left:${Math.random()*88}vw;bottom:-110px;pointer-events:none;opacity:.55;`;

  const color = BALL_CLR[Math.floor(Math.random() * BALL_CLR.length)];

  // body
  const body = document.createElementNS(ns,'ellipse');
  body.setAttribute('cx','30'); body.setAttribute('cy','28');
  body.setAttribute('rx','25'); body.setAttribute('ry','28');
  body.setAttribute('fill', color);

  // highlight
  const hi = document.createElementNS(ns,'ellipse');
  hi.setAttribute('cx','21'); hi.setAttribute('cy','17');
  hi.setAttribute('rx','8'); hi.setAttribute('ry','10');
  hi.setAttribute('fill','white'); hi.setAttribute('opacity','.22');

  // knot
  const knot = document.createElementNS(ns,'polygon');
  knot.setAttribute('points','27,56 33,56 30,63');
  knot.setAttribute('fill', color);

  // string
  const str = document.createElementNS(ns,'path');
  str.setAttribute('d','M30 63 Q24 72 30 80');
  str.setAttribute('stroke','#ccc'); str.setAttribute('stroke-width','1.2'); str.setAttribute('fill','none');

  [body, hi, knot, str].forEach(n => svg.appendChild(n));
  balloonLayer.appendChild(svg);

  const dur    = 11000 + Math.random() * 9000;
  const xDrift = (Math.random() - .5) * 120;

  svg.animate(
    [{ transform:'translateY(0)',                          opacity:.55 },
     { transform:`translate(${xDrift}px,-115vh)`, opacity:0  }],
    { duration:dur, easing:'ease-in-out', fill:'forwards' }
  ).onfinish = () => svg.remove();
}

for (let i = 0; i < 5; i++) setTimeout(spawnBalloon, i * 1800);
setInterval(spawnBalloon, 4500);

/* ─── GLITTER RAIN ─── */
const glColors = ['#E91E8C','#FFB347','#FFD700','#FF6FA7','#C8A2C8','#fff'];

function spawnGlitter() {
  const el  = document.createElement('div');
  const sz  = 3 + Math.random() * 5;
  const dur = 3.5 + Math.random() * 4;
  el.style.cssText = `
    position:fixed;
    width:${sz}px; height:${sz}px;
    border-radius:50%;
    left:${Math.random()*100}vw; top:-6px;
    background:${glColors[Math.floor(Math.random()*glColors.length)]};
    pointer-events:none; z-index:4;
    animation:glitterFall ${dur}s linear ${Math.random()*2}s forwards;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), (dur + 2) * 1000);
}

/* Inject glitter keyframes once */
const gStyle = document.createElement('style');
gStyle.textContent = `
  @keyframes glitterFall {
    from { transform:translateY(0) rotate(0deg);    opacity:1; }
    to   { transform:translateY(100vh) rotate(720deg); opacity:0; }
  }`;
document.head.appendChild(gStyle);

for (let i = 0; i < 35; i++) setTimeout(spawnGlitter, i * 180);
setInterval(spawnGlitter, 550);

/* ─── MUSIC AUTOPLAY ─── */
const music    = document.getElementById('bgMusic');
const btn      = document.getElementById('musicBtn');
const label    = document.getElementById('musicLabel');
let   playing  = false;

function showLabel(text) {
  label.textContent = text;
  label.classList.add('show');
  setTimeout(() => label.classList.remove('show'), 2200);
}

function tryPlay() {
  music.play().then(() => {
    playing = true;
    btn.textContent = '🎵';
    showLabel('🎵 Now Playing');
  }).catch(() => {
    playing = false;
    btn.textContent = '▶️';
    showLabel('Tap ▶️ to play music');
  });
}

/* Attempt autoplay immediately */
tryPlay();

/* Also try on first user interaction if autoplay was blocked */
document.addEventListener('click', function startOnClick() {
  if (!playing) tryPlay();
  document.removeEventListener('click', startOnClick);
}, { once: true });

/* Toggle button */
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (playing) {
    music.pause();
    playing = false;
    btn.textContent = '▶️';
    showLabel('Music paused');
  } else {
    music.play();
    playing = true;
    btn.textContent = '🎵';
    showLabel('🎵 Now Playing');
  }
});
