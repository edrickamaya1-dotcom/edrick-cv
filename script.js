// CV — Edrick Amaya
// Avatar en pixel art generado con Canvas, idioma ES/EN, tema y sección activa. Sin dependencias.

const DEMOS = {
  'control-gastos': '',
  'volcan-digital-landing': '',
};

const EN = {
  'avatar.hint': 'hover me ▸',
  status: 'Available · remote',
  role: 'Junior Software Developer',
  tagline: 'I build web applications with JavaScript, React and Node.js. Student at ITCA-FEPADE.',
  'nav.about': 'About', 'nav.projects': 'Projects', 'nav.skills': 'Skills', 'nav.education': 'Education',
  cv: 'Download CV', theme: 'Theme',
  'about.1': "I'm studying Software Development Engineering (technical degree) at ITCA-FEPADE, expected to graduate in 2027. I enjoy end-to-end web development: building an interface that works well on a phone, wiring it to an API, and leaving the code tidy for whoever reads it next.",
  'about.2': 'One of my first projects was an online store built with HTML, CSS and JavaScript. Since then I have worked with React, Node.js and Express, and I am strengthening my DevOps and GitHub skills through Microsoft Learn.',
  'about.3': "I'm looking for my first junior developer role, ideally remote, on a team where I can learn fast and contribute from the first sprint.",
  'f.where': 'Location', 'f.mode': 'Work mode', 'f.modev': 'Remote · full-time', 'f.focus': 'Focus',
  p1: 'Income and expense tracker. It calculates the monthly balance, groups spending by category and exports to CSV. The calculations are kept separate from the UI so they can be tested.',
  p2: 'REST API for a small business inventory: product CRUD, stock in/out movements, low-stock alerts and statistics. Includes integration tests and CI with GitHub Actions.',
  p3: 'Landing page for a fictional web agency, built without frameworks. Light/dark theme, project filter, pricing toggle and a form with accessible validation.',
  'p4.title': 'Electronics store',
  p4: 'Complete frontend for an online store: navigation, catalog and product pages, split into modules to keep it easy to maintain.',
  more: 'See all repositories →',
  'sk.lang': 'Languages', 'sk.back': 'Backend & data', 'sk.tools': 'Tools', 'sk.platforms': 'Platforms',
  langs: 'Languages', 'l.es': 'Spanish', 'l.native': 'Native', 'l.en': 'English', 'l.it': 'Italian',
  soft: 'Strengths', softlist: 'Proactivity · Leadership · Adaptability · Teamwork · Assertive communication · Problem solving',
  'edu.when': 'Graduation: 2027',
  'edu.degree': 'Technical Degree in Software Development Engineering',
  certs: 'Certifications',
  c1: 'Working with DevOps', c2: 'Introduction to GitHub', c3: 'Introduction to AI and generative agents', c4: 'English B2 (Upper Intermediate)',
  'cta.title': "Let's work together?", 'cta.text': 'If you have an opening or a project, send me an email. I reply quickly.',
  foot: 'Hand-coded with HTML, CSS and JavaScript, no frameworks. The avatar pixel art is generated in the browser with Canvas.',
  source: 'Source code',
};

const $$ = (s) => [...document.querySelectorAll(s)];
const saved = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

/* ================= Avatar pixel art =================
   1. Recorta la cara de la foto y la reduce a 40×40 píxeles.
   2. Reduce los colores a una paleta de 10 con k-means.
   3. Al pasar el mouse, sube la resolución paso a paso hasta la foto real. */
const PHOTO = { src: 'assets/photo.jpg', sx: 130, sy: 130, size: 400 };
const PIXELS = 32;
const COLORS = 10;
const canvas = document.getElementById('avatarCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
const photo = new Image();
let pixelArt = null;

function drawAt(resolution) {
  canvas.width = canvas.height = resolution;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(photo, PHOTO.sx, PHOTO.sy, PHOTO.size, PHOTO.size, 0, 0, resolution, resolution);
}

// k-means simple sobre los colores de la imagen pequeña
function quantize(imageData, k) {
  const { data } = imageData;
  const pixels = [];
  for (let i = 0; i < data.length; i += 4) pixels.push([data[i], data[i + 1], data[i + 2]]);

  // Centros iniciales: colores repartidos de oscuro a claro (resultado estable)
  const byLight = [...pixels].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
  let centers = Array.from({ length: k }, (_, i) => [...byLight[Math.floor(((i + 0.5) / k) * byLight.length)]]);
  const labels = new Array(pixels.length).fill(0);

  for (let iter = 0; iter < 8; iter++) {
    pixels.forEach((p, i) => {
      let best = 0, bestDist = Infinity;
      centers.forEach((c, j) => {
        const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;
        if (d < bestDist) { bestDist = d; best = j; }
      });
      labels[i] = best;
    });
    const sums = centers.map(() => [0, 0, 0, 0]);
    pixels.forEach((p, i) => { const s = sums[labels[i]]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; });
    centers = sums.map((s, j) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : centers[j]));
  }

  pixels.forEach((_, i) => {
    const c = centers[labels[i]];
    data[i * 4] = c[0]; data[i * 4 + 1] = c[1]; data[i * 4 + 2] = c[2];
  });
  return imageData;
}

function showPixelArt() {
  canvas.width = canvas.height = PIXELS;
  ctx.putImageData(pixelArt, 0, 0);
}

let animation = null;
function animateTo(steps, done) {
  clearInterval(animation);
  let i = 0;
  animation = setInterval(() => {
    if (i >= steps.length) { clearInterval(animation); done?.(); return; }
    drawAt(steps[i++]);
  }, 70);
}

photo.onload = () => {
  drawAt(PIXELS);
  pixelArt = quantize(ctx.getImageData(0, 0, PIXELS, PIXELS), COLORS);
  showPixelArt();

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = () => (reduced ? drawAt(296) : animateTo([40, 56, 80, 128, 296]));
  const hide = () => (reduced ? showPixelArt() : animateTo([128, 80, 56, 40], showPixelArt));
  const avatar = document.getElementById('avatar');
  avatar.addEventListener('mouseenter', reveal);
  avatar.addEventListener('mouseleave', hide);
  avatar.addEventListener('focus', reveal);
  avatar.addEventListener('blur', hide);
  // En celulares (sin mouse) un toque alterna entre pixel art y foto
  let showingPhoto = false;
  avatar.addEventListener('touchstart', () => { showingPhoto = !showingPhoto; (showingPhoto ? reveal : hide)(); }, { passive: true });
};
photo.src = PHOTO.src;

/* ================= Idioma ================= */
const ES = Object.fromEntries($$('[data-i18n]').map((el) => [el.dataset.i18n, el.textContent]));
let lang = saved('lang') || 'es';

function setLanguage(next) {
  lang = next;
  const dict = lang === 'en' ? EN : ES;
  $$('[data-i18n]').forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
  $$('[data-lang]').forEach((el) => el.classList.toggle('is-on', el.dataset.lang === lang));
  document.documentElement.lang = lang;
  save('lang', lang);
}
document.getElementById('langToggle').addEventListener('click', () => setLanguage(lang === 'es' ? 'en' : 'es'));

/* ================= Tema ================= */
document.getElementById('themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = current === 'dark' ? 'light' : 'dark';
  save('theme', root.dataset.theme);
});

/* ================= Niveles de idioma (cuadritos) ================= */
$$('.pips').forEach((el) => {
  el.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < el.dataset.level ? 'on' : ''}"></i>`).join('');
});

/* ================= Sección activa en el índice ================= */
const tocLinks = $$('.toc a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    tocLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-30% 0px -60% 0px' });
$$('main section[id]').forEach((s) => observer.observe(s));

/* ================= Demos ================= */
$$('[data-demo]').forEach((a) => {
  const url = DEMOS[a.dataset.demo];
  if (url) a.href = url; else a.closest('.project__links').hidden = true;
});

setLanguage(lang);
