'use strict';
/* ========== EDIT EVERYTHING HERE ========== */
const CONFIG = {
  names: 'Aman & Akansha',
  intro: '',
  about: '',
  photos: [1,2,3,4,5,6,7,8,9].map(n => ({ id:'p'+n, type:'photo', title:'', date:'', location:'', tags:[], caption:'', note:'', layout:['editorial','polaroid','polaroid','contact','contact','contact','editorial','polaroid','polaroid'][n-1], src:`assets/images/photos/p${n}.webp` })),
  /* the order of your moments: m1 comes first */
  videos: [1,2,3,4,5,6,7,8,9,10,11,12].map(n => ({ id:'v'+n, type:'video', title:'', date:'', location:'', tags:[], caption:'', note:'', src:`assets/videos/m${n}.mp4`, poster:`assets/images/memories/m${n}.webp` })),
  timeline: [],
  letters: [],
  reasons: [],
  capsule: { opens:'2027-12-31T00:00:00', text:'' },
  music: [
    { title:'Madhubala rap shayari, Devoyy', src:'assets/music/madhubala.mp3' },
    { title:'Gallan 4, Talwiinder', src:'assets/music/gallan4.mp3', section:'ladakh' }
  ],
  bitmoji: {
    aman:'assets/images/bitmoji/aman.png', akansha:'assets/images/bitmoji/akansha.png',
    amanSitting:'assets/images/bitmoji/aman.png', akanshaSitting:'assets/images/bitmoji/akansha.png',
    dancing:'', hug:''
  },
  finalLine: 'I LOVE YOU, AKANSHA.',
  finalSub: 'Out of all the places in this universe, I’m glad I found you.',
  stars: []
};
/* ========== SITE LOGIC ========== */
const $ = s => document.querySelector(s);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const still = matchMedia('(prefers-reduced-motion: reduce)');

function image(src, alt, onFail) {
  const i = el('img'); i.loading = 'lazy'; i.decoding = 'async'; i.alt = alt;
  i.onerror = () => onFail ? onFail(i) : i.replaceWith(el('span', 'Add ' + src, 'missing'));
  i.src = src; return i;
}

$('#names').textContent = CONFIG.names;
$('#intro').textContent = CONFIG.intro;
$('#about').textContent = CONFIG.about;

/* Gallery, videos, viewer */
const viewer = $('#viewer'), stage = $('#stage');
let shown = [], at = 0, resume = false;
function show(nodes, arrows) {
  stage.replaceChildren(...nodes); $('#arrows').hidden = !arrows;
  if (!viewer.open) viewer.showModal();
}
function showMedia(i) {
  at = (i + shown.length) % shown.length;
  const m = shown[at];
  let media;
  if (m.type === 'video') {
    media = el('video'); media.controls = true; media.playsInline = true; media.preload = 'metadata';
    media.poster = m.poster || ''; media.src = m.src;
    media.onplay = () => { if (!audio.paused) { resume = true; audio.pause(); } };
    media.onerror = () => media.replaceWith(el('p', 'Video not found: ' + m.src, 'missing'));
  } else media = image(m.src, 'Us');
  show([media, ...[m.title, m.caption, m.note].filter(Boolean).map(t => el('p', t))], true);
}
const all = [...CONFIG.photos, ...CONFIG.videos];
[['', 'All tags'], ...[...new Set(all.flatMap(m => m.tags))].map(t => [t, t])].forEach(([v, t]) => $('#tag').add(new Option(t, v)));
function render() {
  const q = $('#q').value.trim().toLowerCase(), tag = $('#tag').value;
  shown = all.filter(m => (!tag || m.tags.includes(tag)) && [m.title, m.date, m.location, m.caption, m.note, m.type, ...m.tags].join(' ').toLowerCase().includes(q));
  const photos = [], videos = [];
  shown.forEach((m, i) => {
    const b = el('button', '', 'card ' + (m.layout || ''));
    if (m.type === 'video') {
      const frame = el('div', '', 'reel'); if (m.poster) frame.style.backgroundImage = `url("${m.poster}")`;
      b.append(frame, el('p', '▶ Play')); videos.push(b);
    } else { b.append(image(m.src, 'Us')); photos.push(b); }
    b.onclick = () => showMedia(i);
  });
  $('#gallery').replaceChildren(...(photos.length ? photos : [el('p', 'No photographs match. Clear the search or tag.')]));
  $('#reels').replaceChildren(...(videos.length ? videos : [el('p', 'No videos match. Clear the search or tag above.')]));
}
$('#q').oninput = $('#tag').onchange = render;
render();
$('#close').onclick = () => viewer.close();
viewer.onclose = () => { if (resume) { resume = false; start(); } const v = stage.querySelector('video'); if (v) v.pause(); stage.replaceChildren(); };
$('#back').onclick = () => showMedia(at - 1);
$('#fwd').onclick = () => showMedia(at + 1);

/* Timeline, letters, reasons, capsule */
CONFIG.timeline.forEach(t => { const li = el('li'); li.append(el('p', t.date, 'hand'), el('h3', t.title), el('p', t.text)); $('#line').append(li); });
CONFIG.letters.forEach(l => { const b = el('button', l.label, 'env'); b.onclick = () => show([el('h2', l.label), el('p', l.text)], false); $('#envelopes').append(b); });
let added = [];
try { added = JSON.parse(localStorage.getItem('ttwk-reasons')) || []; } catch {}
const love = t => $('#loves').append(el('li', t));
[...CONFIG.reasons, ...added].forEach(love);
$('#addForm').onsubmit = e => {
  e.preventDefault(); const t = $('#newLove').value.trim(); if (!t) return;
  love(t); added.push(t); try { localStorage.setItem('ttwk-reasons', JSON.stringify(added)); } catch {}
  e.target.reset();
};
const opens = new Date(CONFIG.capsule.opens);
const days = () => Math.ceil((opens - Date.now()) / 864e5);
$('#countdown').textContent = days() > 0 ? `Sealed for ${days()} more ${days() === 1 ? 'day' : 'days'}.` : 'Ready to open.';
$('#unseal').onclick = () => $('#capsuleText').textContent = days() > 0 ? `Not yet. Come back on ${opens.toDateString()}.` : CONFIG.capsule.text;

/* Bitmoji: missing poses fall back to the standing pair */
const B = CONFIG.bitmoji;
function pose(box, name) {
  box.className = 'pair ' + name;
  const two = (a, b) => box.replaceChildren(
    image(a, 'Aman', i => a !== B.aman ? (i.onerror = () => i.replaceWith(el('span', 'Aman', 'missing')), i.src = B.aman) : i.replaceWith(el('span', 'Aman', 'missing'))),
    image(b, 'Akansha', i => b !== B.akansha ? (i.onerror = () => i.replaceWith(el('span', 'Akansha', 'missing')), i.src = B.akansha) : i.replaceWith(el('span', 'Akansha', 'missing'))));
  if (B[name]) {
    const one = image(B[name], 'Aman and Akansha ' + name, () => { if (box.contains(one)) two(B.aman, B.akansha); });
    one.className = 'solo'; box.replaceChildren(one);
  } else if (name === 'sitting') two(B.amanSitting, B.akanshaSitting);
  else two(B.aman, B.akansha);
}
pose($('#room'), 'sitting'); pose($('#stars2'), 'sitting');
document.querySelectorAll('[data-pose]').forEach(b => b.onclick = () => pose($('#room'), b.dataset.pose));

/* Music: never autoplays; section tracks apply on next/previous */
const audio = new Audio(); audio.preload = 'none'; audio.volume = 0.7;
const times = [];
let current = 0, section = '', shuffle = false;
CONFIG.music.forEach((t, i) => $('#track').add(new Option(t.title, i)));
function load(i, play) {
  times[current] = audio.currentTime; current = i; audio.src = CONFIG.music[i].src; audio.currentTime = times[i] || 0; $('#track').value = i; $('#seek').value = 0;
  if (play) start();
}
const start = () => audio.play().catch(() => { $('#track').options[current].text = 'Add ' + CONFIG.music[current].src; });
function step(d) {
  const ids = CONFIG.music.map((_, i) => i);
  let list = ids.filter(i => CONFIG.music[i].section === section);
  if (!list.length) list = ids;
  let i = list.indexOf(current);
  i = shuffle ? Math.floor(Math.random() * list.length) : i < 0 ? 0 : (i + d + list.length) % list.length;
  load(list[i], true);
}
load(0); audio.loop = true;
$('a.btn').addEventListener('click', () => { if (audio.paused) start(); });
$('#play').onclick = () => audio.paused ? start() : audio.pause();
$('#next').onclick = () => step(1);
$('#prev').onclick = () => step(-1);
audio.onended = () => step(1);
audio.onplay = audio.onpause = () => { $('#play').textContent = audio.paused ? '▶' : '⏸'; $('#play').ariaLabel = audio.paused ? 'Play' : 'Pause'; };
audio.ontimeupdate = () => { if (audio.duration) $('#seek').value = audio.currentTime / audio.duration * 100; };
$('#seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
$('#track').onchange = e => load(+e.target.value, true);
$('#vol').oninput = e => audio.volume = e.target.value; /* iPhone uses hardware volume */
$('#mute').onclick = e => { audio.muted = !audio.muted; e.currentTarget.textContent = audio.muted ? '🔇' : '🔊'; e.currentTarget.ariaPressed = audio.muted; };
$('#shuffle').onclick = e => { shuffle = !shuffle; e.currentTarget.ariaPressed = shuffle; };
const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; section = e.target.id; const want = section === 'ladakh' ? 1 : 0; if (want !== current) load(want, !audio.paused); }), { rootMargin:'-45% 0px -45% 0px' });
document.querySelectorAll('main > *').forEach(s => spy.observe(s));

/* Ladakh sky: fixed stars are pre-rendered, only a few are redrawn */
const canvas = $('#sky'), ctx = canvas.getContext('2d'), base = document.createElement('canvas'), extra = document.createElement('canvas');
let W, H, twinkle = [], glow = 0, meteor = null, frame = 0, visible = false;
const stay = () => $('#stay').ariaPressed === 'true';
function dots(c, n, band, size) {
  for (let i = 0; i < n; i++) {
    const x = Math.random() * W;
    const y = band ? H * .65 - x / W * H * .55 + (Math.random() + Math.random() + Math.random() - 1.5) * H * .09 : Math.random() * H;
    c.fillStyle = `rgba(${band ? '214,200,235' : '255,248,232'},${.2 + Math.random() * .7})`;
    c.fillRect(x, y, Math.random() * size, Math.random() * size);
  }
}
function build() {
  const d = Math.min(devicePixelRatio || 1, 1.5);
  W = canvas.clientWidth; H = canvas.clientHeight;
  [canvas, base, extra].forEach(c => { c.width = W * d; c.height = H * d; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); });
  const b = base.getContext('2d');
  dots(b, W < 600 ? 1200 : 2500, false, 1.8); dots(b, W < 600 ? 1800 : 3500, true, 1.5);
  dots(extra.getContext('2d'), W < 600 ? 3000 : 6000, true, 1.7);
  twinkle = Array.from({ length: W < 600 ? 60 : 120 }, () => [Math.random() * W, Math.random() * H * .7, Math.random() * 6]);
  draw(0);
}
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(base, 0, 0, W, H);
  glow += ((stay() ? 1 : 0) - glow) * (still.matches ? 1 : .03);
  ctx.globalAlpha = glow; ctx.drawImage(extra, 0, 0, W, H);
  ctx.fillStyle = '#fff';
  twinkle.forEach(([x, y, p]) => { ctx.globalAlpha = .5 + .5 * Math.sin(t / 700 + p); ctx.fillRect(x, y, 2, 2); });
  ctx.globalAlpha = 1;
  if (!still.matches && !meteor && Math.random() < (stay() ? .012 : .003)) meteor = { x: Math.random() * W, y: Math.random() * H * .3, life: 1 };
  if (meteor) {
    ctx.strokeStyle = `rgba(255,255,255,${meteor.life})`; ctx.beginPath(); ctx.moveTo(meteor.x, meteor.y); ctx.lineTo(meteor.x - 60, meteor.y - 25); ctx.stroke();
    meteor.x += 7; meteor.y += 3; if ((meteor.life -= .025) <= 0) meteor = null;
  }
}
function loop(t) { draw(t); frame = requestAnimationFrame(loop); }
function run() { cancelAnimationFrame(frame); if (visible && !document.hidden && !still.matches) frame = requestAnimationFrame(loop); }
new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe($('#ladakh'));
document.addEventListener('visibilitychange', run);
still.addEventListener?.('change', () => { run(); draw(0); });
let lastSize = '';
new ResizeObserver(() => { const s = canvas.clientWidth + 'x' + canvas.clientHeight; if (s !== lastSize) { lastSize = s; build(); } }).observe(canvas);

CONFIG.stars.forEach((msg, i) => {
  const b = el('button', '✦'); b.ariaLabel = 'Star message ' + (i + 1);
  b.style.left = (8 + (i * 31) % 80) + '%'; b.style.top = (15 + (i * 47) % 65) + '%';
  b.onclick = () => $('#secret').textContent = msg; $('#specials').append(b);
});
[...CONFIG.finalLine].forEach((c, i) => { const s = el('span', c); s.style.transitionDelay = i * .12 + 's'; $('#final').append(s); });
$('#final').ariaLabel = CONFIG.finalLine;
$('#finalSub').textContent = CONFIG.finalSub;
new IntersectionObserver(([e]) => { if (e.isIntersecting) $('#final').classList.add('show'); }, { threshold:1 }).observe($('#final'));
$('#stay').onclick = e => {
  const on = !stay(); e.currentTarget.ariaPressed = on; e.currentTarget.textContent = on ? 'Sit back down' : 'Stay a little longer';
  pose($('#stars2'), on ? 'dancing' : 'sitting'); if (still.matches) draw(0);
};
/* hide anything that has no content yet */
for (const [id, list] of [['timeline', CONFIG.timeline], ['letters', CONFIG.letters], ['reasons', CONFIG.reasons], ['capsule', CONFIG.capsule.text]]) if (!list.length) { $('#' + id).hidden = true; $(`nav a[href="#${id}"]`).hidden = true; }
if (!CONFIG.stars.length) { $('#secret').hidden = true; $('#specials').style.height = '140px'; }
if (!all.some(m => m.tags.length || m.caption)) $('.filters').hidden = true;
