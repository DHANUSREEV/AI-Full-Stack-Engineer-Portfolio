const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav-links');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));
const filters = [...document.querySelectorAll('[data-filter]')];
const skills = [...document.querySelectorAll('[data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  skills.forEach(skill => {
    skill.hidden = category !== 'all' && !skill.dataset.category.split(' ').includes(category);
  });
}));
document.querySelector('#year').textContent = new Date().getFullYear();

const preview = document.querySelector('#vibe-preview');
const trigger = document.querySelector('.preview-trigger');
const sample = document.querySelector('#signal-sample');
function drawIllustration() {
  const canvas = document.querySelector('#waveform');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height, variant = Number(sample.value);
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = '#263b29';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 23) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  ctx.strokeStyle = '#c6ff99';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 0; x < w; x++) {
    const t = x / w;
    const envelope = Math.sin(Math.PI * t) * (0.55 + 0.35 * Math.sin(t * 19 + variant));
    const y = h / 2 + 85 * envelope * Math.sin(t * (95 + variant * 24)) + 10 * Math.sin(t * 43);
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
trigger.addEventListener('click', () => { preview.showModal(); drawIllustration(); });
document.querySelector('.preview-close').addEventListener('click', () => preview.close());
sample.addEventListener('change', drawIllustration);
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
preview.addEventListener('close', () => trigger.focus());
