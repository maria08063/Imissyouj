const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const svg = $('#bouquet');

/* ---------- Bouquet ---------- */
const COLORS = {            // [heart, middle, edge]
  blush: ['#c9687f', '#efadbd', '#fde3e9'],
  pale:  ['#e59aab', '#f8cdd7', '#fff3f5'],
  white: ['#e8c3b6', '#fbeee8', '#ffffff'],
  dusty: ['#8c3f57', '#c9778b', '#efc0ca']
};
const PETAL = 'M0 0C-.55-.15-.82-.72-.48-.96Q-.3-1.1-.14-.95Q0-1.12.17-.97Q.36-1.1.5-.9C.82-.66.55-.15 0 0Z';
const LEAF = 'M0 0C35-40 85-40 125 0C85 36 35 40 0 0Z';

const defs = () => Object.entries(COLORS).map(([n, [a, b, c]]) =>
  `<radialGradient id="${n}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1.05">
   <stop offset=".1" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('');

function peony(x, y, r, color, delay) {
  let petals = '';
  // [petal count, size, vertical offset] from outer ring to the cupped heart
  [[9, 1, 0], [8, .84, .02], [8, .68, .03], [7, .52, .02], [6, .37, 0], [5, .24, -.02]]
    .forEach(([count, size, dy], ring) => {
      for (let i = 0; i < count; i++) {
        const angle = i * 360 / count + ring * 23 + rand(-12, 12);
        const s = size * r * rand(.9, 1.08);
        petals += `<path d="${PETAL}" transform="translate(0 ${dy * r}) rotate(${angle}) scale(${s})"
          fill="url(#${color})" stroke="${COLORS[color][0]}" stroke-opacity=".3" stroke-width="${.7 / s}"/>`;
      }
    });
  for (let i = 0; i < 9; i++)
    petals += `<circle cx="${rand(-.09, .09) * r}" cy="${rand(-.09, .09) * r}" r="${r * .018}" fill="#e3b25f"/>`;
  return `<g transform="translate(${x} ${y}) scale(1 .92)"><g class="bloom" style="animation-delay:${delay}s">${petals}</g></g>`;
}

const leaf = (x, y, angle, s, fill = '#8fa582') =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"><g class="sway" style="animation-delay:${-rand(0, 6)}s">
   <path d="${LEAF}" fill="${fill}"/><path d="M0 0Q60-6 118 0" fill="none" stroke="#e3ead9" stroke-width="1.5"/></g></g>`;

const bud = (x, y, angle) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0Q8 70 0 130" stroke="#7f9672" stroke-width="4" fill="none"/>
   <circle r="17" fill="#dfa0ae"/><path d="M-6-15Q14-12 8 14Q-8 6-6-15Z" fill="#f4c6d0"/>
   <path d="M-18-2Q-12 24 0 22Q12 24 18-2Q4 16 0 6Q-4 16-18-2Z" fill="#8fa582"/></g>`;

function drawBouquet() {
  const stems = [-44, -28, -12, 4, 20, 36].map(o =>
    `<path d="M${300 - o} 490Q300 560 ${300 + o} 700" stroke="#7f9672" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('');
  svg.innerHTML = `<defs>${defs()}</defs>
    <path d="M62 250Q180 150 300 190Q430 135 540 250L345 590H255Z" fill="#f8dbe1"/>
    ${stems}
    ${leaf(190, 250, 205, 1.1)}${leaf(410, 240, -28, 1.15, '#a7b99a')}${leaf(170, 370, 172, 1)}
    ${leaf(430, 370, 8, 1)}${leaf(290, 170, -100, .9, '#a7b99a')}
    ${bud(150, 165, -32)}${bud(455, 160, 34)}${bud(345, 105, 10)}
    ${peony(245, 195, 78, 'white', .1)}${peony(375, 215, 82, 'pale', .3)}
    ${peony(155, 290, 80, 'dusty', .5)}${peony(452, 305, 76, 'blush', .6)}
    ${peony(295, 290, 108, 'blush', .2)}
    ${peony(200, 395, 82, 'pale', .7)}${peony(400, 395, 78, 'white', .8)}${peony(303, 420, 68, 'dusty', .9)}
    ${leaf(230, 465, 160, .8, '#a7b99a')}${leaf(375, 465, 20, .8)}
    <path d="M70 290Q190 450 345 480L325 590H255Z" fill="#fff6ec" stroke="#e9cfc8"/>
    <path d="M532 290Q420 455 255 495L278 590H345Z" fill="#fdeee8" stroke="#e9cfc8"/>
    <path d="M255 590L215 690Q300 665 385 690L345 590Z" fill="#fff6ec" stroke="#e9cfc8"/>
    <g fill="#c97c90" stroke="#9d5369" stroke-width="1.5">
      <path d="M296 585Q255 620 250 685L270 672L284 690Q280 630 308 590Z"/>
      <path d="M304 585Q345 620 355 680L336 670L322 690Q320 630 292 590Z"/>
      <path d="M300 582C250 535 205 570 232 596C250 612 280 598 300 582Z" fill="#dfa0ae"/>
      <path d="M300 582C350 535 395 570 368 596C350 612 320 598 300 582Z" fill="#dfa0ae"/>
      <rect x="284" y="570" width="32" height="25" rx="9"/>
    </g>`;
}

/* ---------- Atmosphere ---------- */
function drop(type = 'petal') {
  const el = document.createElement('span');
  el.className = type;
  if (type === 'heart') el.textContent = '♡';
  el.style.left = `${rand(-5, 100)}%`;
  el.style.animationDuration = `${rand(8, 15)}s`;
  el.addEventListener('animationend', () => el.remove());
  $('#sky').append(el);
}
function addGlow(count) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('i');
    dot.style.cssText = `left:${rand(5, 92)}%;top:${rand(8, 75)}%;animation-delay:${rand(0, 4)}s`;
    $('#glow').append(dot);
  }
}

/* ---------- Music (generated in the browser, no file needed) ---------- */
let audio, master, timer, chord = 0, playing = false, userMuted = false;
const CHORDS = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 261.6, 329.6, 440], [196, 293.7, 392, 440]];

function note(freq, start, length, volume) {
  const osc = audio.createOscillator(), gain = audio.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + Math.min(1.5, length / 4));
  gain.gain.linearRampToValueAtTime(0, start + length);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length);
}
function playChord() {
  const now = audio.currentTime, notes = CHORDS[chord++ % CHORDS.length];
  notes.forEach(f => note(f, now, 7, .025));
  notes.forEach((f, i) => note(f * 2, now + 1 + i * 1.1, 2.5, .02));
}
function setMusic(on) {
  if (on === playing) return;
  playing = on;
  if (on) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    master = audio.createGain();
    master.connect(audio.destination);
    playChord();
    timer = setInterval(playChord, 6000);
  } else {
    clearInterval(timer);
    audio.close();
  }
  $('#music').textContent = on ? '♪ Music on' : '♪ Music off';
  $('#music').setAttribute('aria-pressed', on);
}

/* ---------- Buttons ---------- */
function openLetter() {
  const area = $('#letter'), button = $('#read');
  if (!area.classList.contains('open')) {
    area.classList.add('open');
    $('#fold').inert = false;
    button.textContent = 'Thank you for reading 🌷';
    button.setAttribute('aria-expanded', 'true');
    for (let i = 0; i < 24; i++) setTimeout(drop, i * 150);
    if (!userMuted) setMusic(true);
  }
  area.scrollIntoView();
}

let noClicks = 0;
const noMessages = [
  "Why don't you want to see them? I picked them just for you.",
  "Aww, not even a little peek?",
  "The flowers are starting to feel a bit left out...",
  "They really hoped you'd come say hello.",
  "Okay, I'll keep them here in case you change your mind.",
  "The little No button is shrinking from sadness now."
];

$('#yes-flowers').addEventListener('click', () => {
  $('#intro').hidden = true;
  document.body.classList.remove('intro-active');
  $('#flowers').focus();
  $('#flowers').scrollIntoView();
});

$('#no-flowers').addEventListener('click', event => {
  noClicks++;
  event.currentTarget.style.setProperty('--no-scale', Math.max(.36, 1 - noClicks * .12));
  $('#intro-message').textContent = noMessages[Math.min(noClicks - 1, noMessages.length - 1)];
});

$('#read').addEventListener('click', openLetter);
$('#music').addEventListener('click', () => { userMuted = playing; setMusic(!playing); });
$('#replay').addEventListener('click', drawBouquet);

drawBouquet();
addGlow(16);
setInterval(() => !document.hidden && drop(), 900);
setInterval(() => !document.hidden && drop('heart'), 3500);
