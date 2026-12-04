// Games Link site builder.
// Every page shares one header, footer and icon set, defined once here.
// Edit this file, then run:  node tools/build.mjs   (from the site folder)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EMAIL = 'info@gameslinkmy.com';
const COMPANY = 'Games Link Sdn. Bhd.';
const REG = '200501000422 (677467-M)';
const YEAR = new Date().getFullYear();

/* ------------------------------------------------------------------ icons */
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5" stroke-width="2.4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2Z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  plug: '<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.01M6 17.5h.01"/>',
  route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>',
  swap: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  lang: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  game: '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.4 2l1.2-1.6a2 2 0 0 1 1.6-.8h3.6a2 2 0 0 1 1.6.8l1.2 1.6A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5Z"/>',
  toggle: '<rect x="2" y="6" width="20" height="12" rx="6"/><circle cx="16" cy="12" r="3"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2c0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2a2 2 0 0 1 2-2H17a5 5 0 0 0 5-5c0-4.4-4.5-8.5-10-8.5Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
};
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
  .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`)
  .join('')}</defs></svg>`;
const ic = (name, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} aria-hidden="true"><use href="#i-${name}"/></svg>`;
const ticks = (items, cls = 'ticks') => `<ul class="${cls}">${items.map((t) => `<li>${ic('check')}<span>${t}</span></li>`).join('')}</ul>`;

/* ------------------------------------------------------------------ site map */
const SOLUTIONS = [
  { href: 'solutions/white-label.html', icon: 'rocket', name: 'White Label', sub: 'Your brand on our setup' },
  { href: 'solutions/turnkey.html', icon: 'box', name: 'Turnkey', sub: 'Full platform, your licence' },
  { href: 'solutions/api.html', icon: 'plug', name: 'Game API & Aggregation', sub: 'Content through one API' },
  { href: 'solutions/compare.html', icon: 'layers', name: 'Compare models', sub: 'All three side by side' },
];
const PLATFORM = [
  { href: 'platform/frontend.html', icon: 'phone', name: 'Front end & apps', sub: 'Web, iOS and Android' },
  { href: 'platform/back-office.html', icon: 'users', name: 'Back office & agents', sub: 'Players, agents, risk' },
  { href: 'platform/payments.html', icon: 'wallet', name: 'Payments', sub: 'Deposits and withdrawals' },
  { href: 'platform/infrastructure.html', icon: 'shield', name: 'Infrastructure & security', sub: 'Cloud, edge, failover' },
  { href: 'platform/operations.html', icon: 'chart', name: 'Operations & growth', sub: 'Bonuses, CRM, VIP' },
];

/* ------------------------------------------------------------------ layout */
const logoSvg = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#141a07"/><rect x="7.5" y="11" width="15" height="18" rx="5" fill="none" stroke="#c6ff3a" stroke-width="3.2"/><rect x="17.5" y="11" width="15" height="18" rx="5" fill="none" stroke="#5b8cff" stroke-width="3.2"/></svg>';

function head(p, page) {
  const url = `https://gameslinkmy.com/${page.file === 'index.html' ? '' : page.file}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${page.title}</title>
<meta name="description" content="${page.desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Games Link">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary">
<link rel="canonical" href="${url}">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0a141d">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Unbounded:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${p}css/style.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${sprite}
<a class="skip" href="#main">Skip to content</a>`;
}

function nav(p, file) {
  const cur = (h) => (h === file ? ' aria-current="page"' : '');
  const dropItems = (list) => list.map((i) => `<a href="${p}${i.href}"${cur(i.href)}><span class="drop__ic">${ic(i.icon)}</span><span><strong>${i.name}</strong><small>${i.sub}</small></span></a>`).join('');
  const inSol = file.startsWith('solutions/') ? ' is-current' : '';
  const inPlat = file.startsWith('platform/') ? ' is-current' : '';
  return `
<header class="nav" id="nav">
  <div class="wrap nav__in">
    <a class="logo" href="${p}index.html" aria-label="Games Link home">${logoSvg}<span>Games<em>Link</em></span></a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item${inSol}"><a href="${p}solutions/compare.html">Solutions ${ic('chev', 'chev')}</a><div class="drop">${dropItems(SOLUTIONS)}</div></div>
      <div class="nav__item${inPlat}"><a href="${p}platform/frontend.html">Platform ${ic('chev', 'chev')}</a><div class="drop">${dropItems(PLATFORM)}</div></div>
      <a href="${p}games.html"${cur('games.html')}>Games</a>
      <a href="${p}about.html"${cur('about.html')}>About</a>
      <a href="${p}contact.html"${cur('contact.html')}>Contact</a>
    </nav>
    <div class="nav__cta">
      <a class="btn btn--ghost btn--sm" href="${p}contact.html">Talk to sales</a>
      <a class="btn btn--primary btn--sm" href="${p}demo.html">Request a demo</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span></button>
  </div>
</header>`;
}

function footer(p) {
  const li = (list) => list.map((i) => `<li><a href="${p}${i.href}">${i.name}</a></li>`).join('');
  return `
<footer class="footer">
  <div class="wrap">
    <div class="footer__grid">
      <div class="footer__about">
        <a class="logo" href="${p}index.html" aria-label="Games Link home">${logoSvg}<span>Games<em>Link</em></span></a>
        <p>${COMPANY} builds and operates iGaming platform technology for licensed operators. B2B only: we do not offer gaming services to players.</p>
      </div>
      <div><h4>Solutions</h4><ul>${li(SOLUTIONS)}</ul></div>
      <div><h4>Platform</h4><ul>${li(PLATFORM)}</ul></div>
      <div><h4>Company</h4><ul><li><a href="${p}about.html">About us</a></li><li><a href="${p}games.html">Game content</a></li><li><a href="${p}demo.html">Request a demo</a></li><li><a href="${p}contact.html">Contact</a></li></ul></div>
    </div>
    <div class="footer__bigwrap"><div class="footer__big" aria-hidden="true">GAMES<span>LINK</span></div></div>
    <div class="footer__legal">
      <span>&copy; ${YEAR} ${COMPANY}, company no. ${REG}. All rights reserved.</span>
      <nav class="footer__links" aria-label="Legal"><a href="${p}privacy.html">Privacy</a><a href="${p}terms.html">Terms</a><a href="${p}responsible-gaming.html">Responsible gaming</a></nav>
      <a class="footer__badge" href="${p}responsible-gaming.html"><b>18+</b> For business clients only. Play responsibly.</a>
    </div>
  </div>
</footer>
<script src="${p}js/main.js" defer></script>
<script src="${p}js/interact.js" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ blocks */
const crumbs = (p, trail) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="${p}index.html">Home</a>${trail.map(([label, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${p}${href}">${label}</a>` : `<span aria-current="page">${label}</span>`}`).join('')}</nav>`;

function pageHero(p, { trail, eyebrow, title, lead, facts = [], actions, visual, extra = "" }) {
  const acts = actions ?? `<a class="btn btn--primary" href="${p}demo.html">Request a demo ${ic('arrow')}</a><a class="btn btn--ghost" href="${p}contact.html">Talk to sales</a>`;
  return `
  <section class="phero${visual ? '' : ' phero--solo'}" aria-labelledby="page-h">
    <div class="wrap phero__grid">
      <div>
        ${crumbs(p, trail)}
        <span class="eyebrow reveal-up">${eyebrow}</span>
        <h1 id="page-h" class="reveal-up d1">${title}</h1>
        <p class="phero__lead reveal-up d2">${lead}</p>
        ${facts.length ? `<div class="phero__facts reveal-up d3">${facts.map(([b, t]) => `<span><b>${b}</b>${t}</span>`).join('')}</div>` : ''}
        <div class="phero__actions reveal-up d4">${acts}</div>${extra}
      </div>
      ${visual ? `<div class="reveal-up d2">${visual}</div>` : ''}
    </div>
  </section>`;
}

const sectionHead = (eyebrow, title, lead, id) => `<div class="head reveal"><span class="eyebrow">${eyebrow}</span><h2${id ? ` id="${id}"` : ''}>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>`;

const cardGrid = (cols, items) => `<div class="cards cards--${cols}">${items.map((c) => `
  <${c.href ? `a href="${c.href}"` : 'article'} class="card reveal">
    ${c.no ? `<span class="card__no">${c.no}</span>` : `<span class="card__ic">${ic(c.icon)}</span>`}
    <h3>${c.title}</h3><p>${c.text}</p>${c.list ? ticks(c.list, '') : ''}
    ${c.href ? `<span class="card__more">${c.more || 'Learn more'} ${ic('arrow')}</span>` : ''}
  </${c.href ? 'a' : 'article'}>`).join('')}</div>`;

const faqBlock = (p, items, title = 'Frequently asked questions') => `
  <section class="section" aria-labelledby="faq-h">
    <div class="wrap faq__grid">
      <div class="reveal">
        <span class="eyebrow">FAQ</span>
        <h2 id="faq-h" class="h2">${title}</h2>
        <p class="lead">Can't find your answer? Our sales team replies within one business day.</p>
        <a class="btn btn--ghost" style="margin-top:28px" href="${p}contact.html">Ask a question</a>
      </div>
      <div class="faq__list reveal">
        ${items.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join('\n        ')}
      </div>
    </div>
  </section>`;

const ctaBand = (p, title, text) => `
  <section class="section section--tight">
    <div class="wrap">
      <div class="ctaband reveal">
        <div><h2>${title}</h2><p>${text}</p></div>
        <div class="btns"><a class="btn btn--primary" href="${p}demo.html">Request a demo ${ic('arrow')}</a><a class="btn btn--ghost" href="${p}contact.html">Talk to sales</a></div>
      </div>
    </div>
  </section>`;

const timeline = (steps) => `<div class="timeline">${steps.map(([tag, t, d]) => `<div class="tl reveal"><b>${tag}</b><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;

const table = (head, rows) => `<div class="dtable reveal"><div class="table-scroll"><table><thead><tr>${head.map((h, i) => `<th scope="col">${h || '<span class="sr-only">Item</span>'}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c) => `<td${c === 'Included' || c === 'Yes' ? ' class="yes"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;

const split = ({ eyebrow, title, text, list, visual, flip, link }) => `
      <div class="split${flip ? ' split--flip' : ''}">
        <div class="reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2><p>${text}</p>${list ? ticks(list) : ''}${link || ''}</div>
        <div class="reveal">${visual}</div>
      </div>`;


/* ------------------------------------------------------------------ photographs (public-domain / CC0 stand-ins from Wikimedia Commons, no credit required) */
const PHOTOS = {
  corridor: { id: 'f176163288', w: 1280, h: 1029, big: true, alt: '' },
  racks: { id: 'f79473706', w: 1280, h: 853, big: true, alt: '' },
  code: { id: 'f62297721', w: 1280, h: 853, big: true, alt: '' },
  monitor: { id: 'f62049414', w: 1280, h: 853, big: true, alt: '' },
  laptop: { id: 'f61740057', w: 1280, h: 853, big: true, alt: '' },
  phonepay: { id: 'f58816981', w: 1280, h: 853, big: true, alt: '' },
  streets: { id: 'f61752824', w: 1280, h: 854, big: true, alt: '' },
  pitchnight: { id: 'f62050290', w: 1280, h: 853, big: true, alt: 'An amateur football match at night under a single floodlight' },
  crowd: { id: 'f62209000', w: 1280, h: 850, big: true, alt: '' },
};
const photo = (p, key, sizes, extra = '') => {
  const f = PHOTOS[key];
  const base = `${p}assets/img/photo-${f.id}`;
  const set = [`${base}-500.jpg 500w`, `${base}-960.jpg 960w`].concat(f.big ? [`${base}.jpg 1280w`] : []).join(', ');
  return `<img src="${base}${f.big ? '' : '-960'}.jpg" srcset="${set}" sizes="${sizes}" width="${f.w}" height="${f.h}" alt="${f.alt}" loading="lazy" decoding="async" data-source="stand-in" data-subject="stand-in"${extra}>`;
};


/* ------------------------------------------------------------------ Asia-Pacific dot map (Natural Earth, public domain; see tools/make-map.mjs) */
const APAC = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'apac-dots.json'), 'utf8'));
const apacXY = (lon, lat) => [Math.round((lon - APAC.proj.lon0) * APAC.proj.scale), Math.round((APAC.proj.lat1 - lat) * APAC.proj.scale)];
const apacMap = () => {
  const home = { name: 'Malaysia', xy: apacXY(101.69, 3.14) };
  const mk = [
    { name: 'Thailand', xy: apacXY(100.5, 13.75), dx: -14, anchor: 'end' },
    { name: 'Vietnam', xy: apacXY(106.7, 10.8), dx: 14, anchor: 'start' },
    { name: 'Philippines', xy: apacXY(120.98, 14.6), dx: 14, anchor: 'start' },
    { name: 'Indonesia', xy: apacXY(106.85, -6.2), dx: 14, anchor: 'start' },
  ];
  const [hx, hy] = home.xy;
  const arcs = mk.map((m, i) => { const [x, y] = m.xy; const mx = (hx + x) / 2, my = Math.min(hy, y) - 50; const d = `M${hx} ${hy} Q${mx} ${my} ${x} ${y}`; return `<path class="apac__arc" d="${d}"/><path class="apac__pulse p${i + 1}" d="${d}"/>`; }).join('');
  const dots = APAC.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('');
  const markers = mk.map((m) => `<g class="apac__m" data-name="${m.name}"><circle class="apac__mk" cx="${m.xy[0]}" cy="${m.xy[1]}" r="7"/><text x="${m.xy[0] + m.dx}" y="${m.xy[1] + 5}" text-anchor="${m.anchor}">${m.name}</text></g>`).join('');
  return `<div class="apac" role="img" aria-label="Map of Asia-Pacific: Games Link is based in Malaysia and supports Thailand, Vietnam, the Philippines and Indonesia">
    <svg viewBox="90 40 700 640" preserveAspectRatio="xMidYMid slice"><g class="apac__dots">${dots}</g>${arcs}${markers}
      <g class="apac__m apac__home" data-name="Malaysia"><circle class="apac__ring" cx="${hx}" cy="${hy}" r="14"/><circle class="apac__hub" cx="${hx}" cy="${hy}" r="10"/><text x="${hx - 18}" y="${hy + 30}" text-anchor="end">Malaysia</text></g></svg>
    <div class="apac__legend"><span><i class="h"></i>Based in Malaysia</span><span><i></i>Markets we support</span></div>
  </div>`;
};

/* ------------------------------------------------------------------ extra blocks */
const bento = (tiles) => `<div class="bento">${tiles.map((t) => {
  const tag = t.href ? `a href="${t.href}"` : 'article';
  return `<${tag} class="tile reveal ${t.cls || ''}">${t.tag ? `<span class="tile__tag">${t.tag}</span>` : ''}${t.icon ? `<span class="tile__ic">${ic(t.icon)}</span>` : ''}<h3>${t.title}</h3>${t.text ? `<p>${t.text}</p>` : ''}${t.list ? ticks(t.list, 'ticks') : ''}${t.visual ? `<div class="tile__visual">${t.visual}</div>` : ''}${t.href ? `<span class="tile__more">${t.more || 'Learn more'} ${ic('arrow')}</span>` : ''}</${t.href ? 'a' : 'article'}>`;
}).join('')}</div>`;
const rowsx = (items) => `<div class="rowsx">${items.map(([icon, t, d]) => `<div class="rowx reveal">${ic(icon)}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div>`;
const statement = (html, bg) => `<section class="section section--tight${bg ? ' photoband' : ''}">${bg || ''}<div class="wrap"><p class="statement reveal">${html}</p></div></section>`;
const layernav = (p, file) => { const cur = PLATFORM.findIndex((l) => l.href === file); return `<nav class="layernav" aria-label="Platform layers"><span class="layernav__label">Platform layers <b>0${cur + 1} / 0${PLATFORM.length}</b></span><ol class="layernav__steps">${PLATFORM.map((l, i) => `<li class="${i < cur ? 'is-done' : i === cur ? 'is-current' : ''}"><a href="${p}${l.href}"${i === cur ? ' aria-current="page"' : ''}><span class="ln__dot">0${i + 1}</span><span class="ln__name">${l.name.split(' & ')[0]}</span></a></li>`).join('')}</ol></nav>`; };
const pager = (p, file) => {
  const i = PLATFORM.findIndex((l) => l.href === file);
  const card = (l, k, dir) => `<a class="pg pg--${dir}" href="${p}${l.href}"><span class="pg__arrow" aria-hidden="true">${ic('arrow')}</span><span class="pg__body"><small>${dir === 'prev' ? 'Previous layer' : 'Next layer'}</small><strong>${l.name}</strong></span><span class="pg__no" aria-hidden="true">0${k + 1}</span></a>`;
  const prev = i > 0 ? card(PLATFORM[i - 1], i - 1, 'prev') : '';
  const next = i < PLATFORM.length - 1 ? card(PLATFORM[i + 1], i + 1, 'next') : '';
  return `<section class="section section--tight"><div class="wrap"><nav class="pager${prev && next ? '' : ' pager--one'}" aria-label="Platform layers">${prev}${next}</nav></div></section>`;
};
const GAME_ART = [
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="16" width="40" height="56" rx="6" fill="rgba(255,255,255,.14)"/><path d="M32 32c-6 7-10 9.5-10 14a5 5 0 0 0 8.4 3.6L29 56h6l-1.4-6.4A5 5 0 0 0 42 46c0-4.5-4-7-10-14z" fill="currentColor" stroke="none"/><path d="M18 23h4M42 65h4" stroke-width="2.2"/><rect x="62" y="16" width="40" height="56" rx="6" fill="rgba(255,255,255,.22)"/><path d="M82 57c-9-6-13-10-13-15a6 6 0 0 1 13-3 6 6 0 0 1 13 3c0 5-4 9-13 15z" fill="#ff5a6e" stroke="none"/><path d="M68 23h4M92 65h4" stroke-width="2.2"/><circle cx="18" cy="96" r="5" fill="#ff3b5c" stroke="none"/><path d="M28 90.5a8 8 0 0 1 0 11M34 86.5a14 14 0 0 1 0 19"/><ellipse cx="86" cy="102" rx="15" ry="5.5"/><path d="M71 102v-7M101 102v-7"/><ellipse cx="86" cy="95" rx="15" ry="5.5" fill="rgba(255,255,255,.18)"/><path d="M77 95h4M91 95h4" stroke-width="3"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="30" y="10" width="52" height="15" rx="4" fill="rgba(255,255,255,.18)"/><path d="M56 13.5l1.9 3.9 4.3.6-3.1 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3.1-3 4.3-.6z" fill="currentColor" stroke="none"/><rect x="20" y="25" width="72" height="78" rx="10" fill="rgba(255,255,255,.08)"/><rect x="27" y="36" width="58" height="32" rx="5" fill="rgba(0,0,0,.28)"/><path d="M46.3 36v32M65.7 36v32"/><path d="M22 52h3M87 52h3" stroke-width="3"/><path d="M31 45h10l-6 15" stroke-width="3"/><path d="M56 44l7.5 8L56 62l-7.5-10z" fill="rgba(255,255,255,.35)"/><path d="M48.5 52h15M56 44l-3 8 3 10 3-10z" stroke-width="1.6"/><rect x="69" y="47" width="13" height="10" rx="2"/><path d="M71.5 52h8" stroke-width="2"/><circle cx="34" cy="78" r="3" fill="currentColor" stroke="none"/><circle cx="44" cy="78" r="3" fill="currentColor" stroke="none"/><rect x="56" y="74" width="22" height="8" rx="3"/><rect x="32" y="88" width="48" height="9" rx="3" fill="rgba(0,0,0,.25)"/><path d="M92 66h7V30"/><circle cx="99" cy="25" r="5.5" fill="currentColor" stroke="none"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="68" cy="60" r="32" fill="rgba(255,255,255,.08)"/><path d="M68 46l13.3 9.7-5.1 15.6H59.8l-5.1-15.6z" fill="currentColor" stroke="none"/><path d="M68 46V28.5M81.3 55.7l15.8-5.6M76.2 71.3l9.6 13.9M59.8 71.3l-9.6 13.9M54.7 55.7l-15.8-5.6"/><path d="M60 29.5l8-1.5 8 1.5-2.5 6.5h-11z" fill="currentColor" stroke="none"/><path d="M97.5 51l1 8.5-.5 8-6-3 1-10z" fill="currentColor" stroke="none"/><path d="M38.5 51l-1 8.5.5 8 6-3-1-10z" fill="currentColor" stroke="none"/><path d="M52 86.5l5 4.5 7 1.5 1-6.5-8-3z" fill="currentColor" stroke="none"/><path d="M84 86.5l-5 4.5-7 1.5-1-6.5 8-3z" fill="currentColor" stroke="none"/><path d="M10 46h18M6 60h20M10 74h18" stroke-width="3"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="54" cy="50" r="32" fill="rgba(255,255,255,.07)"/><circle cx="40" cy="62" r="6" fill="rgba(255,255,255,.22)"/><circle cx="56" cy="67" r="6"/><circle cx="70" cy="56" r="6" fill="rgba(255,255,255,.22)"/><circle cx="46" cy="44" r="6"/><circle cx="62" cy="38" r="6" fill="rgba(255,255,255,.12)"/><path d="M54 18v-6M48 12h12"/><path d="M38 78l-8 22M70 78l8 22M24 100h60"/><path d="M84 54h14v12"/><circle cx="98" cy="82" r="11" fill="rgba(255,255,255,.22)"/><text x="98" y="87" text-anchor="middle" font-size="14" font-weight="800" font-family="system-ui, sans-serif" fill="currentColor" stroke="none">7</text></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="28" width="44" height="62" rx="7" fill="rgba(255,255,255,.16)"/><rect x="16.5" y="34.5" width="31" height="49" rx="4"/><circle cx="25" cy="45" r="4.6"/><circle cx="39" cy="45" r="4.6"/><circle cx="32" cy="59" r="4.6" fill="currentColor" stroke="none"/><circle cx="25" cy="73" r="4.6"/><circle cx="39" cy="73" r="4.6"/><rect x="66" y="58" width="36" height="36" rx="8" fill="rgba(255,255,255,.12)"/><circle cx="75" cy="67" r="3.4" fill="currentColor" stroke="none"/><circle cx="84" cy="76" r="3.4" fill="currentColor" stroke="none"/><circle cx="93" cy="85" r="3.4" fill="currentColor" stroke="none"/><circle cx="84" cy="28" r="14" fill="rgba(255,255,255,.1)"/><circle cx="84" cy="28" r="7"/><path d="M84 14v5M84 37v5M70 28h5M93 28h5" stroke-width="3"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M48 14h24v13a12 12 0 0 1-24 0z" fill="rgba(255,255,255,.18)"/><path d="M48 18h-6a7 7 0 0 0 7 11M72 18h6a7 7 0 0 1-7 11M60 39v7M51 50h18"/><path d="M28 62h64a15 15 0 0 1 15 15l-3 17a9.5 9.5 0 0 1-16 5l-8-8H40l-8 8a9.5 9.5 0 0 1-16-5l-3-17a15 15 0 0 1 15-15z" fill="rgba(255,255,255,.1)"/><path d="M34 72v14M27 79h14" stroke-width="3.4"/><circle cx="86" cy="72" r="3" fill="currentColor" stroke="none"/><circle cx="93" cy="79" r="3" fill="currentColor" stroke="none"/><circle cx="86" cy="86" r="3" fill="currentColor" stroke="none"/><circle cx="79" cy="79" r="3" fill="currentColor" stroke="none"/><circle cx="50" cy="88" r="4.5"/><circle cx="70" cy="88" r="4.5"/><path d="M55 72h10" stroke-width="2"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 64C28 46 54 42 72 52l20-12-4 24 4 24-20-12C54 86 28 82 16 64z" fill="rgba(255,255,255,.12)"/><path d="M46 48l9-11 11 9" fill="rgba(255,255,255,.12)"/><path d="M50 80l6 9 7-7"/><circle cx="29" cy="60" r="3.6" fill="currentColor" stroke="none"/><path d="M40 52c4.5 8 4.5 17 0 25"/><path d="M50 56c2.8 2.6 2.8 6.4 0 9M58 54c3.2 3.4 3.2 9.6 0 13M50 69c2.4 2.2 2.4 4.8 0 7M66 57c2.6 3 2.6 7 0 10"/><path d="M19 69c3 1.5 6 1.5 8 0"/><circle cx="96" cy="22" r="11"/><circle cx="96" cy="22" r="2.6" fill="currentColor" stroke="none"/><path d="M96 7v7M96 30v7M81 22h7M104 22h7"/><circle cx="12" cy="40" r="3"/><circle cx="20" cy="30" r="2"/><circle cx="10" cy="26" r="1.6"/></g>`,
  `<g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 104h94M14 104V20" stroke-opacity=".35"/><path d="M14 102C46 100 66 86 80 60V104H14z" fill="rgba(255,255,255,.1)" stroke="none"/><path d="M14 102C46 100 66 86 80 60" stroke-width="3.4"/><path d="M14 78h4M14 56h4M14 34h4" stroke-opacity=".5"/><g transform="translate(97 36) rotate(38)"><path d="M0-18c7 6 8 17 4.5 26h-9C-8-1-7-12 0-18z" fill="rgba(255,255,255,.25)"/><circle cx="0" cy="-5" r="3" fill="currentColor" stroke="none"/><path d="M-4.5 4l-6 7 6-1M4.5 4l6 7-6-1"/><path d="M-3 10l3 8 3-8" stroke="#ffb02e"/></g><text x="22" y="38" font-size="17" font-weight="800" font-family="ui-monospace, monospace" fill="currentColor" stroke="none">2.40×</text></g>`,
];

/* ------------------------------------------------------------------ UI mocks (each used once) */
const M = {
  dash: `<div class="dash" role="img" aria-label="The Games Link back office: revenue, active players, deposits, a live bet feed and system alerts">
    <div class="dash__bar"><span class="dash__dots"><i></i><i></i><i></i></span><span class="dash__title">Back office · Overview</span><span class="dash__live">Live</span></div>
    <div class="dash__body">
      <div class="dash__side" aria-hidden="true"><span class="on"><i></i>Overview</span><span><i></i>Players</span><span><i></i>Agents</span><span><i></i>Payments</span><span><i></i>Games</span><span><i></i>Bonuses</span><span><i></i>Risk</span><span><i></i>Reports</span></div>
      <div class="dash__main" aria-hidden="true">
        <div class="kpis"><div class="kpi"><small>GGR today</small><strong>$48,210</strong><em>+12.4%</em></div><div class="kpi"><small>Active players</small><strong>3,904</strong><em>+6.1%</em></div><div class="kpi"><small>Deposits</small><strong>$126.7k</strong><em class="down">−2.3%</em></div></div>
        <div class="chart"><div class="chart__head"><span>Revenue, last 24 h</span><span>USD</span></div>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none"><defs><linearGradient id="fillg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c6ff3a" stop-opacity=".3"/><stop offset="1" stop-color="#c6ff3a" stop-opacity="0"/></linearGradient></defs><g stroke="rgba(255,255,255,.06)"><path d="M0 30h400M0 60h400M0 90h400"/></g><path d="M0 96 C30 90 45 70 70 74 S110 92 135 78 175 40 200 46 240 70 265 58 300 22 330 28 370 44 400 18 V120 H0Z" fill="url(#fillg)"/><path class="line2" d="M0 100 C40 96 60 88 90 90 S150 80 180 76 240 74 270 66 330 58 360 54 400 48"/><path class="line" d="M0 96 C30 90 45 70 70 74 S110 92 135 78 175 40 200 46 240 70 265 58 300 22 330 28 370 44 400 18"/></svg></div>
        <div class="dash__row">
          <div class="feed"><h4>Live bets</h4><ul data-feed><li><b>pl_8842 · Baccarat</b><span>+$120</span></li><li><b>pl_1307 · Slots</b><span>+$35</span></li><li><b>pl_5520 · Football</b><span>+$80</span></li><li><b>pl_2291 · Roulette</b><span>+$60</span></li></ul></div>
          <div class="alerts"><h4>System</h4><ul><li><i></i>All regions healthy</li><li><i class="warn"></i>3 withdrawals awaiting review</li><li><i class="info"></i>Traffic spike filtered at edge</li></ul></div>
        </div>
      </div>
    </div></div>`,

  skins: `<div class="browser" role="img" aria-label="One platform shown in three different brand skins"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">yourbrand.com</span></div>
    <div class="skins" aria-hidden="true">
      <div class="skin" style="--sk-bg:#14102a;--sk-ac:#ffcc33;--sk-2:#ff6a2b"><div class="skin__top">LUCKY88<b>Join</b></div><div class="skin__hero"></div><div class="skin__grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
      <div class="skin" style="--sk-bg:#04141a;--sk-ac:#2ef2c4;--sk-2:#1f6fff"><div class="skin__top">TIDEPLAY<b>Join</b></div><div class="skin__hero"></div><div class="skin__grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
      <div class="skin" style="--sk-bg:#1a0707;--sk-ac:#ff4d6d;--sk-2:#ffb02e"><div class="skin__top">REDJADE<b>Join</b></div><div class="skin__hero"></div><div class="skin__grid"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
    </div>
    <div class="skins__foot"><span>Same platform, three brands</span><b>Theme switched in minutes</b></div></div>`,

  checklist: `<div class="mock" role="img" aria-label="A launch tracker showing completed and remaining launch steps"><div class="mock__title"><span>Launch tracker · YourBrand</span><span>72%</span></div><div class="progress"><s></s></div><div class="checklist" aria-hidden="true">
    <div class="ok"><i></i>Agreement signed<span>done</span></div>
    <div class="ok"><i></i>Brand theme &amp; domain<span>done</span></div>
    <div class="ok"><i></i>Payment channels connected<span>done</span></div>
    <div class="run"><i></i>Game lobby &amp; promotions<span>in progress</span></div>
    <div><i></i>Final sign-off &amp; go live<span>next</span></div></div></div>`,

  arch: `<div class="visual bracket" role="img" aria-label="Turnkey architecture: your domain and licence on top of a dedicated Games Link platform stack"><div class="mock__title"><span>Your dedicated stack</span><span>Turnkey</span></div><div class="arch" aria-hidden="true">
    <div class="arch__row"><span class="arch__label">Brand</span><div class="arch__cells"><span class="you">Your domain</span><span class="you">Your licence</span><span class="you">Your apps</span></div></div>
    <div class="arch__row"><span class="arch__label">Edge</span><div class="arch__cells"><span class="gl">CDN</span><span class="gl">DDoS filter</span><span class="gl">WAF</span></div></div>
    <div class="arch__row"><span class="arch__label">Platform</span><div class="arch__cells"><span class="gl">Front end</span><span class="gl">Back office</span><span class="gl">Game hub</span><span class="gl">Bonus engine</span></div></div>
    <div class="arch__row"><span class="arch__label">Money</span><div class="arch__cells"><span class="gl">Wallet</span><span class="you">Your PSPs</span><span class="gl">Our PSPs</span></div></div>
    <div class="arch__row"><span class="arch__label">Data</span><div class="arch__cells"><span class="you">Dedicated database &amp; backups</span></div></div>
  </div><div class="arch__legend"><span><i style="background:var(--green)"></i>Yours</span><span><i style="background:var(--cyan)"></i>Run by Games Link</span></div></div>`,

  kanban: `<div class="visual" role="img" aria-label="A shared roadmap board with requested, in-progress and shipped features"><div class="mock__title"><span>Shared roadmap</span><span>This quarter</span></div><div class="kanban" aria-hidden="true">
    <div class="kanban__col"><h4>Requested <span>3</span></h4><div class="kcard kcard--you">Local wallet integration<small>your request</small></div><div class="kcard">Loyalty points shop<small>platform</small></div><div class="kcard kcard--you">Custom VIP lounge page<small>your request</small></div></div>
    <div class="kanban__col"><h4>Building <span>2</span></h4><div class="kcard kcard--you">Khmer language pack<small>your request</small></div><div class="kcard">Faster lobby search<small>platform</small></div></div>
    <div class="kanban__col"><h4>Shipped <span>3</span></h4><div class="kcard">Agent payout export<small>platform</small></div><div class="kcard kcard--you">Branded app splash<small>your request</small></div><div class="kcard">2FA for staff<small>platform</small></div></div>
  </div></div>`,

  apiCode: `<div class="code bracket" role="img" aria-label="An example API request that launches a game for a player"><div class="code__bar"><i></i><i></i><i></i><span>POST /v1/games/launch</span></div><pre><span class="c">// Launch a game for a player (example)</span>
<span class="k">curl</span> -X POST https://api.example.com/v1/games/launch \\
  -H <span class="s">"Authorization: Bearer $API_KEY"</span> \\
  -d <span class="s">'{
    "player_id": "pl_8842",
    "game_code": "baccarat_live_01",
    "currency":  "USD",
    "wallet":    "seamless"
  }'</span>

<span class="c">// Response</span>
{ <span class="s">"launch_url"</span>: <span class="s">"https://play.example.com/s/9f2c…"</span>,
  <span class="s">"expires_in"</span>: <span class="n">300</span> }</pre></div>`,

  seq: `<div class="visual" role="img" aria-label="Seamless wallet sequence: the player bets, Games Link asks your wallet to debit, your wallet confirms, the result is credited"><div class="mock__title"><span>Seamless wallet · one bet</span><span>~ms</span></div><div class="seq" aria-hidden="true">
    <div class="seq__actor">Player</div><div class="seq__actor gl">Games Link</div><div class="seq__actor">Your wallet</div>
    <div class="seq__lines"><span class="seq__mid"></span>
      <div class="seq__msg r" style="top:30px;left:16.66%;width:33.33%"><span>place bet $20</span></div>
      <div class="seq__msg r" style="top:90px;left:50%;width:33.33%"><span>POST /debit</span></div>
      <div class="seq__msg l" style="top:150px;left:50%;width:33.33%"><span>200 OK · balance</span></div>
      <div class="seq__msg r" style="top:210px;left:50%;width:33.33%"><span>POST /credit (win)</span></div>
      <div class="seq__msg l" style="top:260px;left:16.66%;width:33.33%"><span>result shown</span></div>
    </div></div></div>`,

  endpoints: `<div class="visual" role="img" aria-label="A list of Game API endpoints"><div class="mock__title"><span>API reference</span><span>v1</span></div><div class="endpoints" aria-hidden="true">
    <div class="get"><b>GET</b><span>/v1/games<em>Catalogue with images, RTP, markets</em></span></div>
    <div class="post"><b>POST</b><span>/v1/games/launch<em>Start a session, get a launch URL</em></span></div>
    <div class="post"><b>POST</b><span>/v1/wallet/debit · /credit<em>Seamless wallet callbacks</em></span></div>
    <div class="post"><b>POST</b><span>/v1/wallet/transfer<em>Move funds in and out (transfer mode)</em></span></div>
    <div class="get"><b>GET</b><span>/v1/rounds/{id}<em>Round history and replay link</em></span></div>
    <div class="get"><b>GET</b><span>/v1/reports/daily<em>GGR by game, provider, currency</em></span></div></div></div>`,

  devices: `<div class="devices" role="img" aria-label="The player site on a desktop, a tablet and a phone"><div class="device device--desk"><div class="device__s"><span class="bar" style="width:40%"></span><i class="h"></i><span class="row" style="--c:6"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b><b style="--g:linear-gradient(150deg,#c6ff3a,#3e6b0a)"></b><b style="--g:linear-gradient(150deg,#12a3a0,#0c6b6b)"></b><b style="--g:linear-gradient(150deg,#ffb02e,#b5541a)"></b><b style="--g:linear-gradient(150deg,#ff4d6d,#6b1f3a)"></b></span><span class="row" style="--c:6"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b><b style="--g:linear-gradient(150deg,#c6ff3a,#3e6b0a)"></b><b style="--g:linear-gradient(150deg,#12a3a0,#0c6b6b)"></b><b style="--g:linear-gradient(150deg,#ffb02e,#b5541a)"></b><b style="--g:linear-gradient(150deg,#ff4d6d,#6b1f3a)"></b></span></div></div><div class="device device--tab"><div class="device__s"><span class="bar" style="width:60%"></span><i class="h"></i><span class="row" style="--c:3"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b><b style="--g:linear-gradient(150deg,#c6ff3a,#3e6b0a)"></b></span><span class="row" style="--c:3"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b><b style="--g:linear-gradient(150deg,#c6ff3a,#3e6b0a)"></b></span></div></div><div class="device device--ph"><div class="device__s"><span class="bar"></span><i class="h"></i><span class="row" style="--c:2"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b></span><span class="row" style="--c:2"><b style="--g:linear-gradient(150deg,#e2702a,#a3265a)"></b><b style="--g:linear-gradient(150deg,#5b8cff,#1d2a6b)"></b></span></div></div></div>`,

  phone: `<div class="phone" style="width:190px" role="img" aria-label="A branded player app on a phone"><div class="phone__screen" style="height:360px" aria-hidden="true"><div class="phone__top"><span>YourBrand</span><b>$250.00</b></div><div class="phone__banner"><small>Welcome offer</small>Your promotion</div><div class="phone__cats"><span>Live</span><span>Slots</span><span>Sports</span><span>Lotto</span></div><div class="phone__games"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>`,

  theme: `<div class="mock" role="img" aria-label="The brand theme editor with colours, logo and language settings"><div class="mock__title"><span>Theme editor</span><span>Draft</span></div><div class="pay" aria-hidden="true">
    <div><i style="background:#c6ff3a;color:#0b0f00">Aa</i><span><b>Primary colour</b><span>Buttons, highlights</span></span><span class="status">#C6FF3A</span></div>
    <div><i>LOGO</i><span><b>Logo &amp; favicon</b><span>SVG or PNG</span></span><span class="status">Uploaded</span></div>
    <div><i>EN</i><span><b>Languages</b><span>English, 中文, Bahasa, ไทย, Tiếng Việt</span></span><span class="status">5 on</span></div>
    <div><i>CUR</i><span><b>Currencies</b><span>Per market</span></span><span class="status wait">Review</span></div></div></div>`,

  tree: `<div class="mock bracket" role="img" aria-label="An agent tree with commission levels"><div class="mock__title"><span>Agent tree</span><span>This month</span></div><div class="tree" aria-hidden="true"><div><span><b>Master agent</b><br><span>412 players</span></span><em>Comm. 35%</em></div><div class="l2"><span><b>Agent · North</b><br><span>188 players</span></span><em>Comm. 25%</em></div><div class="l3"><span><b>Sub-agent 07</b><br><span>64 players</span></span><em>Comm. 15%</em></div><div class="l2"><span><b>Agent · South</b><br><span>224 players</span></span><em>Comm. 25%</em></div></div></div>`,

  risk: `<div class="mock" role="img" aria-label="Risk alerts in the back office"><div class="mock__title"><span>Risk alerts</span><span>Today</span></div><div class="pay" aria-hidden="true">
    <div><i>DUP</i><span><b>Duplicate account suspected</b><span>Same device as pl_1307</span></span><span class="status wait">Review</span></div>
    <div><i>BON</i><span><b>Bonus abuse pattern</b><span>3 accounts, one IP</span></span><span class="status wait">Review</span></div>
    <div><i>KYC</i><span><b>KYC documents approved</b><span>pl_5520</span></span><span class="status">Done</span></div>
    <div><i>LIM</i><span><b>Deposit limit reached</b><span>pl_2291 · self-set</span></span><span class="status">Applied</span></div></div></div>`,

  pay: `<div class="mock bracket" role="img" aria-label="A live list of deposits and withdrawals with their status"><div class="mock__title"><span>Transactions</span><span>Live</span></div><div class="pay" aria-hidden="true"><div><i>BNK</i><span><b>Deposit · Online banking</b><span>pl_8842 · 2 s ago</span></span><span class="status">Matched</span></div><div><i>QR</i><span><b>Deposit · QR payment</b><span>pl_1307 · 9 s ago</span></span><span class="status">Matched</span></div><div><i>USDT</i><span><b>Withdrawal · Crypto</b><span>pl_5520 · 31 s ago</span></span><span class="status wait">Review</span></div><div><i>EW</i><span><b>Deposit · E-wallet</b><span>pl_2291 · 1 min ago</span></span><span class="status">Matched</span></div></div></div>`,

  flow: `<div class="visual" role="img" aria-label="A withdrawal moving through risk check, finance approval and payout"><div class="mock__title"><span>Withdrawal #W-20931 · $1,250</span><span>pl_5520</span></div><div class="flow" aria-hidden="true">
    <div class="flow__step done"><span class="flow__dot">1</span><span><b>Request received</b><small>Player · 14:02</small></span><span class="status">Done</span></div>
    <div class="flow__step done"><span class="flow__dot">2</span><span><b>Automatic risk check</b><small>Wagering met · no flags</small></span><span class="status">Passed</span></div>
    <div class="flow__step now"><span class="flow__dot">3</span><span><b>Finance approval</b><small>Over $1,000 needs a second approver</small></span><span class="status wait">Waiting</span></div>
    <div class="flow__step"><span class="flow__dot">4</span><span><b>Payout sent</b><small>Via the player's chosen method</small></span><span class="status" style="background:var(--surface-3);color:var(--muted)">Next</span></div></div></div>`,

  status: `<div class="visual bracket" role="img" aria-label="A status page showing all systems operational with 90 days of uptime bars"><div class="status-pg" aria-hidden="true">
    <div class="status-pg__top"><i></i><b>All systems operational</b><span>updated 12 s ago</span></div>
    ${['Player front end', 'Back office', 'Payments', 'Game hub'].map((n, k) => `<div class="svc"><p>${n}<span>operational</span></p><div class="uptime">${Array.from({ length: 45 }, (_, i) => `<i${(i === 17 && k === 2) || (i === 33 && k === 0) ? ' class="w"' : ''}></i>`).join('')}</div></div>`).join('')}
  </div></div>`,

  bars: `<div class="mock" role="img" aria-label="Edge latency per region"><div class="mock__title"><span>Edge latency</span><span>p95</span></div><div class="bars" aria-hidden="true"><div><span>Region A</span><s style="--w:28%"></s><b>38 ms</b></div><div><span>Region B</span><s style="--w:36%"></s><b>47 ms</b></div><div><span>Region C</span><s style="--w:44%"></s><b>58 ms</b></div><div><span>Region D</span><s style="--w:52%"></s><b>66 ms</b></div></div><div class="shield">${ic('shield')}<span><b>Volumetric attack filtered</b><span>Players saw no interruption</span></span></div></div>`,

  netmap: `<div class="netmap" role="img" aria-label="Edge nodes connected to a central platform core and a backup region">
    <svg viewBox="0 0 520 450" aria-hidden="true"><g class="dots" data-dots></g>
      ${['M260 230 C220 170 170 130 120 110', 'M260 230 C300 160 360 120 410 100', 'M260 230 C200 260 150 300 110 330', 'M260 230 C320 280 370 310 420 330', 'M260 230 C262 290 268 340 270 390'].map((d, i) => `<path class="link" d="${d}"/><path class="pulse p${i + 1}" d="${d}"/>`).join('')}
      <circle class="node" cx="120" cy="110" r="9"/><text x="120" y="88" text-anchor="middle">Edge</text>
      <circle class="node" cx="410" cy="100" r="9"/><text x="410" y="78" text-anchor="middle">Edge</text>
      <circle class="node" cx="110" cy="330" r="9"/><text x="110" y="360" text-anchor="middle">Edge</text>
      <circle class="node" cx="420" cy="330" r="9"/><text x="420" y="360" text-anchor="middle">Edge</text>
      <circle class="node" cx="270" cy="390" r="9"/><text x="290" y="395">Backup region</text>
      <circle class="ring" cx="260" cy="230" r="22"/><circle class="node node--hub" cx="260" cy="230" r="16"/>
      <text x="260" y="270" text-anchor="middle" style="fill:#f3f5f7;font-weight:700">Platform core</text></svg>
    <div class="netmap__legend"><span><i></i>Live traffic</span><span><i class="c"></i>Encrypted links</span></div></div>`,

  camp: `<div class="mock bracket" role="img" aria-label="Active bonus campaigns with their claim rates"><div class="mock__title"><span>Campaigns</span><span>Active</span></div><div class="camp" aria-hidden="true"><div><p>Welcome bonus <span>Claimed 64%</span></p><s style="--w:64%"></s></div><div><p>Weekend reload <span>Claimed 41%</span></p><s style="--w:41%"></s></div><div><p>VIP cashback <span>Claimed 78%</span></p><s style="--w:78%"></s></div><div><p>Referral reward <span>Claimed 23%</span></p><s style="--w:23%"></s></div></div></div>`,

  vip: `<div class="visual" role="img" aria-label="Five VIP tiers with their perks"><div class="mock__title"><span>VIP programme</span><span>5 tiers</span></div><div class="vip" aria-hidden="true">
    <div class="vip__tier"><b style="--t:#e9eef5">Diamond</b><span>Personal host, custom limits, event invites</span><em>top 1%</em></div>
    <div class="vip__tier"><b style="--t:#c6ff3a">Platinum</b><span>Weekly cashback, priority withdrawals</span><em>top 5%</em></div>
    <div class="vip__tier"><b style="--t:#ffcc33">Gold</b><span>Birthday bonus, higher reload</span><em>top 15%</em></div>
    <div class="vip__tier"><b style="--t:#c0c8d6">Silver</b><span>Monthly reload bonus</span><em>active</em></div>
    <div class="vip__tier"><b style="--t:#d39a6a">Bronze</b><span>Welcome missions</span><em>new</em></div></div></div>`,

  lobby: `<div class="browser bracket" role="img" aria-label="A game lobby with category filters and game cards showing provider and RTP"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">yourbrand.com/lobby</span></div><div class="lobby" aria-hidden="true">
    <div class="lobby__chips"><span class="on">All</span><span>Live</span><span>Slots</span><span>Sports</span><span>Fishing</span><span>Crash</span></div>
    ${[['Baccarat', '#0f8a5c,#0b2233', 'Live', '98.9%'], ['Dragon Reels', '#e2702a,#a3265a', 'Slot', '96.5%'], ['Ocean Hunt', '#12a3a0,#0c6b6b', 'Fishing', '97.0%'], ['Rocket X', '#5b8cff,#1d2a6b', 'Crash', '97.0%'], ['Roulette', '#b0263f,#4a1530', 'Live', '97.3%'], ['Gold Rush', '#c79a1a,#7a4a12', 'Slot', '96.1%'], ['Football', '#2a6bd1,#1c3d7a', 'Sports', '—'], ['Sic Bo', '#2f7d32,#133d2a', 'Live', '97.2%']].map(([n, g, t, r]) => `<div class="gcard"><i style="--g:linear-gradient(150deg,${g})" data-l="${n}"></i><div><b>${t}</b><span>RTP ${r}</span></div></div>`).join('')}
  </div></div>`,

  catalogue: `<div class="mock" role="img" aria-label="The game catalogue screen in the back office, with providers switched on and off per market"><div class="mock__title"><span>Game catalogue</span><span>Market: Thailand</span></div><div class="pay" aria-hidden="true">
    <div><i>LIVE</i><span><b>Live casino · Provider A</b><span>Baccarat, roulette, game shows</span></span><span class="status">On</span></div>
    <div><i>SLOT</i><span><b>Slots · Provider B</b><span>Video slots and jackpots</span></span><span class="status">On</span></div>
    <div><i>SPT</i><span><b>Sports · Provider C</b><span>Pre-match and in-play</span></span><span class="status">On</span></div>
    <div><i>FISH</i><span><b>Fishing · Provider D</b><span>Multiplayer arcade</span></span><span class="status wait">Off</span></div></div></div>`,
};


/* ------------------------------------------------------------------ pages */
const pages = [];
const page = (file, title, desc, body) => pages.push({ file, title, desc, body });
const GAMES = [
  ['Live casino', 'Baccarat, roulette, blackjack and game shows streamed live from studios.', '#0f8a5c', '#0b2233'],
  ['Slots', 'Video slots, progressive jackpots and buy-feature titles.', '#e2702a', '#a3265a'],
  ['Sports betting', 'Pre-match and in-play odds across football, basketball, tennis and more.', '#2a6bd1', '#1c3d7a'],
  ['Lottery', 'Keno, 4D-style draws and number games.', '#c79a1a', '#7a4a12'],
  ['Card & board', 'Poker, mahjong, rummy and local favourites.', '#b0263f', '#4a1530'],
  ['Esports', 'Match and map markets on the major titles.', '#5b8cff', '#1d2a6b'],
  ['Fishing & arcade', 'Multiplayer shooting games, a Southeast Asia favourite.', '#12a3a0', '#0c6b6b'],
  ['Crash & mini games', 'Fast rounds: cash out before the multiplier crashes.', '#5c8f12', '#1d2b08'],
];

/* ---------- HOME ---------- */
page('index.html', 'Games Link | B2B Platform Provider for Asia-Pacific',
  'Games Link builds and runs a complete iGaming platform in-house: front end, back office, payments and infrastructure. White Label, Turnkey and Game API for operators in Asia-Pacific.',
  (p) => `
  <section class="hero2" aria-labelledby="hero-h">
    <div class="wrap">
      <span class="pill reveal-up"><b>B2B</b> Platform technology · Asia-Pacific</span>
      <h1 id="hero-h" class="reveal-up d1">The platform behind <span class="grad">your brand.</span></h1>
      <p class="hero2__lead reveal-up d2">Front end, back office, payments and infrastructure, all built and run by one team, with game content from established providers. Launch on our setup, run it under your own licence, or plug in our games through one API.</p>
      <div class="hero2__actions reveal-up d3"><a class="btn btn--primary" href="${p}demo.html">Request a demo ${ic('arrow')}</a><a class="btn btn--ghost" href="${p}solutions/compare.html">Find your model</a></div>
      <div class="hero2__stage reveal-up d4">
        ${M.dash}
        <div class="float-card" aria-hidden="true"><span class="float-card__icon">${ic('shield')}</span><span><small>Edge protection</small><strong>Attack mitigated</strong></span></div>
        <div class="float-card float-card--r" aria-hidden="true"><span class="float-card__icon">${ic('wallet')}</span><span><small>Deposit · QR</small><strong>Matched in 2 s</strong></span></div>
        <div class="hero2__fade"></div>
      </div>
    </div>
  </section>

  <div class="marquee" aria-label="Game categories"><div class="marquee__track">${[...GAMES, ...GAMES].map(([n], i) => `<span${i >= GAMES.length ? ' aria-hidden="true"' : ''}>${n.replace('&', '&amp;')}</span>`).join('')}</div></div>

  <section class="section" aria-labelledby="models-h">
    <div class="wrap">
      ${sectionHead('Engagement models', 'Three ways in. One platform underneath.', 'Choose how much of the stack you want to own. You can start on one model and move to another as you grow.', 'models-h')}
      ${bento([
        { icon: 'rocket', tag: 'fastest', title: 'White Label', text: 'Your brand on our platform and licence arrangement. We run the tech, you run the marketing.', href: `${p}solutions/white-label.html`, more: 'Explore White Label' },
        { icon: 'box', tag: 'full control', title: 'Turnkey', text: 'A dedicated deployment under your own licence. Your data, your payment channels, your roadmap.', href: `${p}solutions/turnkey.html`, more: 'Explore Turnkey' },
        { icon: 'plug', tag: 'content only', title: 'Game API', text: 'Keep your platform and add every game category through a single wallet integration.', href: `${p}solutions/api.html`, more: 'Explore Game API' },
        { cls: 'b-full tile--big', icon: 'target', title: 'Not sure which fits? Answer three questions.', text: 'Our model finder recommends White Label, Turnkey or Game API based on your licence, platform and timeline.', href: `${p}solutions/compare.html#finder`, more: 'Take the 30-second quiz' },
      ])}
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="layers-h">
    <div class="wrap">
      ${sectionHead('The platform', 'Five layers, all built by us', 'No white-labelled vendor underneath. When something needs fixing or building, our own engineers do it.', 'layers-h')}
      <div class="stacklist">${PLATFORM.map((l, i) => `<a class="stackrow reveal" href="${p}${l.href}"><span class="stackrow__no">0${i + 1}</span><h3>${l.name}</h3><p>${['A fast player site and native apps, themed to your brand in every language you sell in.', 'One console for players, multi-level agents, risk rules, KYC and live reporting.', 'Local deposit and payout methods per market, matched automatically and approved in steps.', 'Multi-region cloud behind an edge that filters DDoS traffic before it reaches you.', 'Bonus engine, CRM segments, VIP tiers and reports that show what pays back.'][i]}</p><span class="stackrow__go">${ic('arrow')}</span></a>`).join('')}</div>
    </div>
  </section>

  <section class="section" aria-labelledby="more-h">
    <div class="wrap">
      ${sectionHead('Content & uptime', 'What players see, and what keeps it online', '', 'more-h')}
      ${bento([
        { cls: 'b-half', icon: 'game', title: 'Every game category, one integration', text: 'Live casino, slots, sports, lottery, fishing and more. Switch providers on or off per market from the back office.', visual: `<div class="chips">${GAMES.map(([n, , a]) => `<span class="chip" style="--c:${a}"><i></i>${n.replace('&', '&amp;')}</span>`).join('')}</div>`, href: `${p}games.html`, more: 'Browse categories' },
        { cls: 'b-half', icon: 'shield', title: 'Built to stay online', text: 'Several cloud regions, a DDoS-filtering edge and automatic failover, watched around the clock.', visual: M.netmap, href: `${p}platform/infrastructure.html`, more: 'See the infrastructure' },
      ])}
    </div>
  </section>

  ${statement('Built in-house means there is <em>no vendor</em> standing between your problem and the fix.', photo(p, 'corridor', '100vw', ' class="photoband__img"'))}

  <section class="section section--alt" aria-labelledby="why-h">
    <div class="wrap">
      ${sectionHead('Why Games Link', 'What working with us is like', '', 'why-h')}
      <div class="why__grid reveal">
        <div class="why__item"><b>01</b><h3>We wrote the code.</h3><p>Changes ship on your timeline, not a third-party vendor's.</p></div>
        <div class="why__item"><b>02</b><h3>We know the region.</h3><p>Languages, payment methods and support hours set up for Asia-Pacific.</p></div>
        <div class="why__item"><b>03</b><h3>One contract.</h3><p>Platform, content, payments and hosting from one accountable partner.</p></div>
        <div class="why__item"><b>04</b><h3>We answer.</h3><p>24/7 technical support and a named account manager.</p></div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="process-h">
    <div class="wrap">
      ${sectionHead('Process', 'From first call to first deposit', '', 'process-h')}
      <ol class="steps">
        <li class="step reveal"><span class="step__no">01</span><h3>Consultation</h3><p>We map your markets, model, budget and timeline, then send a written proposal.</p><small>Discovery</small></li>
        <li class="step reveal"><span class="step__no">02</span><h3>Configuration</h3><p>Brand, games, payments and languages set up on a staging environment.</p><small>Staging</small></li>
        <li class="step reveal"><span class="step__no">03</span><h3>Integration &amp; testing</h3><p>Live payment tests, load tests and a walkthrough with your team.</p><small>Sign-off</small></li>
        <li class="step reveal"><span class="step__no">04</span><h3>Go live</h3><p>A monitored launch, then ongoing support and platform updates.</p><small>Launch</small></li>
      </ol>
    </div>
  </section>

  ${faqBlock(p, [
    ['Do I need my own gaming licence?', 'Not for White Label: you launch under the licence arrangement we provide. Turnkey and Game API clients operate under their own licence.'],
    ['How is pricing structured?', 'White Label and Game API are revenue share. Turnkey is a setup fee plus a monthly fee or revenue share. You get a full quote after the first call.'],
    ['Which markets do you support?', 'The platform is built for Asia-Pacific: local languages, currencies and payment methods. Tell us your target markets and we confirm what is available.'],
    ['Do you offer games to players directly?', 'No. Games Link is a B2B technology provider. We supply software and services to business clients only.'],
  ], 'Questions operators ask')}
  ${ctaBand(p, 'See the platform live', 'A 45-minute walkthrough of the player site, back office and payments, set up for your markets.')}`);

/* ---------- WHITE LABEL ---------- */
page('solutions/white-label.html', 'White Label Platform | Games Link',
  'Launch your own iGaming brand on the Games Link platform. We provide the licence arrangement, platform, content, payments and hosting; you focus on brand and players.',
  (p) => `
  ${pageHero(p, { trail: [['Solutions', 'solutions/compare.html'], ['White Label']], eyebrow: 'White Label', title: 'Your brand, live on our platform.', lead: 'Launch under the licence arrangement we provide, on a platform that is already running. We handle technology, content, payments and hosting; your team owns the brand and player marketing.', facts: [['Licence', 'provided'], ['Model', 'revenue share'], ['Setup', 'fastest route']], visual: M.skins })}

  <section class="section" aria-labelledby="who-h">
    <div class="wrap">
      ${sectionHead('Who it is for', 'For teams that want to launch, not build', '', 'who-h')}
      ${rowsx([
        ['rocket', 'First-time operators', 'Enter the market without building a platform or applying for a licence first.'],
        ['users', 'Affiliates with an audience', 'Turn the traffic you already send elsewhere into a brand you own.'],
        ['target', 'Brands testing a new country', 'Open quickly, measure demand, then decide whether to go Turnkey.'],
        ['chart', 'Marketing-led teams', 'Spend your time on acquisition and retention while we run the stack.'],
      ])}
    </div>
  </section>

  <section class="section section--alt" aria-labelledby="inc-h">
    <div class="wrap">
      ${sectionHead("What's in the box", 'Switched on from day one', '', 'inc-h')}
      ${bento([
        { cls: 'b-half', icon: 'palette', title: 'Your brand, everywhere', text: 'Logo, colours, domain and app icons applied across the player site, apps and emails.', list: ['Branded web and mobile apps', 'Your own domain and SSL', 'Branded player emails and SMS'] },
        { cls: 'b-half', icon: 'game', title: 'A full game lobby', text: 'Every category we carry is integrated and ready to switch on per market.', list: ['Live casino, slots, sports and more', 'Lobby order and banners you control', 'Promotions tied to games'] },
        { cls: 'b-half', icon: 'wallet', title: 'Payments that already work', text: 'Deposits and payouts run through channels we have integrated and tested.', list: ['Local methods per market', 'Automatic deposit matching', 'Payout approval steps'] },
        { cls: 'b-half', icon: 'server', title: 'Hosting and support', text: 'The site runs on our infrastructure, with engineers watching it around the clock.', list: ['Multi-region hosting', 'DDoS protection', '24/7 technical support'] },
      ])}
    </div>
  </section>

  <section class="section" aria-labelledby="resp-h">
    <div class="wrap">
      ${sectionHead('Who does what', 'Clear responsibilities from the start', 'Every White Label agreement spells this out, so nothing falls between two teams.', 'resp-h')}
      ${table(['Area', 'Games Link', 'You', 'Shared'], [
        ['Licence arrangement', 'Yes', '', ''], ['Platform, apps and updates', 'Yes', '', ''], ['Game content and providers', 'Yes', '', ''], ['Payments and hosting', 'Yes', '', ''],
        ['Brand direction and design input', '', 'Yes', ''], ['Player acquisition and marketing', '', 'Yes', ''], ['Agent recruitment', '', 'Yes', ''],
        ['Customer service', '', '', 'Yes'], ['Bonus and promotion strategy', '', '', 'Yes'],
      ])}
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${split({ eyebrow: 'Launch tracker', title: 'Watch your launch come together', text: 'From the day you sign, a shared tracker shows every launch step, who owns it and what is left, so there are no surprises on go-live day.', list: ['Agreement, brand theme and domain', 'Payment channels and game lobby', 'Final sign-off and monitored go-live'], visual: M.checklist })}
    </div>
  </section>

  ${faqBlock(p, [
    ['Can I move from White Label to Turnkey later?', 'Yes. Many brands start on White Label and move to Turnkey once they hold their own licence. We plan the migration so players and balances carry over.'],
    ['How much can I customise the design?', 'Logo, colours, banners, lobby layout and languages are yours to set. Deeper custom features are available on Turnkey.'],
    ['Can I use my own payment channel?', 'White Label runs on the channels we have already integrated. Your own channels are supported on Turnkey.'],
    ['Whose name appears on the site?', 'Your brand is the face of the site. Licence details are disclosed in the footer, as regulation requires.'],
  ], 'White Label questions')}
  ${ctaBand(p, 'Ready to launch your brand?', 'Tell us your markets and we will come back with a White Label proposal and a demo slot.')}`);

/* ---------- TURNKEY ---------- */
page('solutions/turnkey.html', 'Turnkey Platform | Games Link',
  'Deploy the complete Games Link iGaming platform under your own licence: dedicated environment, your data, your payment channels and custom features.',
  (p) => `
  ${pageHero(p, { trail: [['Solutions', 'solutions/compare.html'], ['Turnkey']], eyebrow: 'Turnkey', title: 'The whole platform, under your licence.', lead: 'A dedicated deployment of every layer of the Games Link platform. You hold the licence, the player data and the roadmap; we keep it running for you or alongside your team.', facts: [['Licence', 'yours'], ['Data', 'yours'], ['Model', 'setup + monthly or share']], visual: M.arch })}

  ${statement('Your licence. Your data. <em>Our platform</em>, running only for you.', photo(p, 'monitor', '100vw', ' class="photoband__img"'))}

  <section class="section section--alt" aria-labelledby="get-h">
    <div class="wrap">
      ${sectionHead('What you get', 'Full control without building from zero', '', 'get-h')}
      ${bento([
        { cls: 'b-wide', icon: 'server', title: 'A dedicated environment', text: 'Your own servers, database, domains and backups, isolated from every other client. Staging and production from day one.' },
        { icon: 'key', title: 'Your data', text: 'Full admin access, exports and reporting. Player data belongs to you.' },
        { icon: 'wallet', title: 'Your payment channels', text: 'Connect your own providers next to the ones we have integrated.' },
        { icon: 'palette', title: 'A custom front end', text: 'Bespoke design and features on top of the standard player site.' },
        { icon: 'code', title: 'Access for your developers', text: 'Documentation and environments so your own team can build too.' },
      ])}
    </div>
  </section>

  <section class="section" aria-labelledby="dep-h">
    <div class="wrap">
      ${sectionHead('Deployment', 'Two ways to host it', '', 'dep-h')}
      ${bento([
        { cls: 'b-half', icon: 'shield', tag: 'managed', title: 'Managed by Games Link', text: 'We host, monitor and update the platform in our cloud, behind our edge protection.', list: ['24/7 monitoring and on-call engineers', 'DDoS protection and CDN included', 'Updates rolled out for you'] },
        { cls: 'b-half', icon: 'building', tag: 'self-hosted', title: 'In your own cloud account', text: 'We deploy into a cloud account you own and support it remotely, with a documented hand-over.', list: ['Your cloud bill, your access controls', 'Infrastructure as code for your team', 'Our engineers on support contract'] },
      ])}
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${split({ eyebrow: 'Roadmap', title: 'Your requests on a shared roadmap', text: 'Turnkey clients see a live roadmap with their own feature requests next to platform work, so you always know what is coming and when.', list: ['Request features and integrations any time', 'See status from requested to shipped', 'Platform improvements included at no cost'], visual: M.kanban })}
    </div>
  </section>

  <section class="section" aria-labelledby="time-h">
    <div class="wrap">
      ${sectionHead('Rollout', 'Delivered in four phases', 'The schedule depends on how much you customise. You get a dated plan after the consultation.', 'time-h')}
      ${timeline([
        ['Phase 1', 'Scoping', 'Markets, licence, integrations and custom features agreed.'],
        ['Phase 2', 'Deployment', 'Dedicated environment built and licence details configured.'],
        ['Phase 3', 'Customisation', 'Front-end design, payment channels and extra features delivered.'],
        ['Phase 4', 'Go live', 'Testing, sign-off and a monitored production launch.'],
      ])}
    </div>
  </section>

  ${faqBlock(p, [
    ['What licence do I need?', 'A gaming licence valid for the markets you target. We configure the platform for its technical and reporting requirements.'],
    ['Can I migrate from another platform?', 'Yes. We import players, balances and history from your current system and plan a cut-over with minimal downtime.'],
    ['How is Turnkey priced?', 'A one-off setup fee, then either a monthly platform fee or a revenue share. The proposal sets out both options.'],
  ], 'Turnkey questions')}
  ${ctaBand(p, 'Plan your Turnkey deployment', 'Share your licence, markets and must-have features, and we will scope the rollout with you.')}`);

/* ---------- API ---------- */
page('solutions/api.html', 'Game API & Aggregation | Games Link',
  'Connect once to the Games Link Game API and offer every game category on your existing platform, with seamless or transfer wallet and a full sandbox.',
  (p) => `
  ${pageHero(p, { trail: [['Solutions', 'solutions/compare.html'], ['Game API & Aggregation']], eyebrow: 'Game API & Aggregation', title: 'One integration. The whole catalogue.', lead: 'Keep your platform and add our content through a single API. One wallet integration covers every provider and category we carry.', facts: [['Integration', 'days'], ['Wallet', 'seamless or transfer'], ['Sandbox', 'included']], visual: M.apiCode, actions: `<a class="btn btn--primary" href="${p}contact.html?subject=Game%20API">Get sandbox access ${ic('arrow')}</a><a class="btn btn--ghost" href="${p}demo.html">Request a demo</a>` })}

  <section class="section" aria-labelledby="how-h">
    <div class="wrap">
      ${sectionHead('How it works', 'Sandbox to live in four steps', '', 'how-h')}
      <ol class="steps">
        <li class="step reveal"><span class="step__no">01</span><h3>Get sandbox keys</h3><p>Credentials, docs and test games the day you sign.</p><small>Day 1</small></li>
        <li class="step reveal"><span class="step__no">02</span><h3>Build the wallet</h3><p>Implement seamless or transfer calls against the sandbox.</p><small>Build</small></li>
        <li class="step reveal"><span class="step__no">03</span><h3>Certify</h3><p>We run a test script against your integration and sign it off.</p><small>Test</small></li>
        <li class="step reveal"><span class="step__no">04</span><h3>Go live</h3><p>Production keys issued and games switched on in your lobby.</p><small>Live</small></li>
      </ol>
    </div>
  </section>

  <section class="section section--alt">
    <div class="wrap">
      ${split({ eyebrow: 'Wallet modes', title: 'Seamless or transfer, your choice', text: 'Seamless wallet keeps one balance on your side and we call you on every bet. Transfer wallet moves funds into the game session and back. Both work with every provider.', list: ['Idempotent calls with safe retries', 'Signed requests and IP allow-listing', 'Rollback handling for interrupted rounds'], visual: M.seq })}
      ${split({ eyebrow: 'API reference', title: 'A small, predictable API', text: 'A handful of endpoints covers the catalogue, game launch, wallet and reporting. Everything returns JSON and is versioned.', list: ['Catalogue with images, RTP and markets', 'Round history with replay links', 'Daily GGR reports by provider'], visual: M.endpoints, flip: true })}
    </div>
  </section>

  <section class="section photoband photoband--soft" aria-labelledby="dev-h">${photo(p, 'code', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('For developers', 'Built to integrate without surprises', '', 'dev-h')}
      ${rowsx([
        ['code', 'Full sandbox', 'Test games and fake balances that behave like production.'],
        ['file', 'Clear documentation', 'Every endpoint with examples, error codes and test cases.'],
        ['bell', 'Webhooks', 'Events for round results, jackpots and provider maintenance.'],
        ['lock', 'Security', 'HMAC-signed requests, IP allow-lists and key rotation.'],
        ['users', 'Shared support channel', 'Talk directly to our integration engineers while you build.'],
        ['chart', 'Reporting endpoints', 'Pull GGR and round data straight into your own BI.'],
      ])}
    </div>
  </section>

  ${faqBlock(p, [
    ['How long does integration take?', 'A team familiar with wallet integrations usually completes it in days. Our engineers support you throughout.'],
    ['Do I need my own licence?', 'Yes. Game API clients operate under their own licence in the markets they serve.'],
    ['How is it priced?', 'Revenue share on the content you use. Rates depend on providers and volume.'],
  ], 'Game API questions')}
  ${ctaBand(p, 'Start integrating this week', 'Tell us about your platform and we will send documentation and sandbox credentials.')}`);

/* ---------- COMPARE + QUIZ ---------- */
const quizQ = (name, legend, opts) => `<fieldset class="quiz__q"><legend>${legend}</legend><div class="quiz__opts">${opts.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"><span>${t}</span></label>`).join('')}</div></fieldset>`;
page('solutions/compare.html', 'Compare White Label, Turnkey and Game API | Games Link',
  'Compare the three ways to work with Games Link side by side, or answer three questions and get a recommendation.',
  (p) => `
  ${pageHero(p, { trail: [['Solutions'], ['Compare models']], eyebrow: 'Solutions', title: 'Which model fits your business?', lead: 'All three run on the same in-house platform. The difference is who holds the licence, who owns the data and how much of the stack you take on.', actions: `<a class="btn btn--primary" href="#finder">Take the quiz ${ic('arrow')}</a><a class="btn btn--ghost" href="#table">See the full table</a>` })}

  <section class="section" style="padding-top:0" id="finder" aria-labelledby="finder-h">
    <div class="wrap" style="max-width:920px">
      ${sectionHead('Model finder', 'Three questions, one recommendation', '', 'finder-h')}
      <form class="quiz reveal" data-quiz data-base="${p}">
        ${quizQ('licence', '1. Do you hold a gaming licence for your target markets?', [['no', 'Not yet'], ['soon', 'Applying'], ['yes', 'Yes']])}
        ${quizQ('platform', '2. Do you already run your own player platform?', [['no', 'No'], ['yes', 'Yes, we have one']])}
        ${quizQ('speed', '3. What matters most right now?', [['fast', 'Launching fast'], ['control', 'Full control'], ['content', 'More game content']])}
        <p class="quiz__hint" data-quiz-hint>Answer all three to see your match.</p>
        <div class="quiz__result" data-quiz-result role="status" aria-live="polite"></div>
      </form>
    </div>
  </section>

  <section class="section section--alt" id="table" aria-labelledby="tbl-h">
    <div class="wrap">
      ${sectionHead('Side by side', 'The full comparison', '', 'tbl-h')}
      ${table(['', 'White Label', 'Turnkey', 'Game API'], [
        ['Gaming licence', 'Provided', 'Your own', 'Your own'], ['Platform', 'Shared, branded', 'Dedicated', 'Your existing platform'],
        ['Front end & apps', 'Included', 'Included, customisable', 'Not included'], ['Back office & agents', 'Included', 'Included', 'Content reports only'],
        ['Player data', 'Shared access', 'Yours', 'Yours'], ['Payments', 'Our channels', 'Ours or yours', 'Yours'],
        ['Hosting & security', 'Included', 'Included or your cloud', 'Content servers only'], ['Custom features', 'Configuration only', 'Yes', 'Not applicable'],
        ['Speed to launch', 'Fastest', 'Phased by scope', 'Days to integrate'], ['Commercials', 'Revenue share', 'Setup + monthly or share', 'Revenue share'],
      ])}
    </div>
  </section>

  <section class="section" aria-labelledby="go-h">
    <div class="wrap">
      <h2 id="go-h" class="sr-only">Model pages</h2>
      ${bento([
        { icon: 'rocket', title: 'White Label', text: 'New brands and affiliates without a licence.', href: `${p}solutions/white-label.html`, more: 'Read more' },
        { icon: 'box', title: 'Turnkey', text: 'Licensed operators who want full control.', href: `${p}solutions/turnkey.html`, more: 'Read more' },
        { icon: 'plug', title: 'Game API', text: 'Platforms that only need more content.', href: `${p}solutions/api.html`, more: 'Read more' },
      ])}
    </div>
  </section>
  ${ctaBand(p, 'Still weighing it up?', 'Book a call and we will recommend a model based on your markets, licence and team.')}`);

/* ---------- PLATFORM PAGES ---------- */
const pHero = (p, file, name, h1, lead, visual) => pageHero(p, { trail: [['Platform', 'platform/frontend.html'], [name]], eyebrow: `Platform · layer 0${PLATFORM.findIndex((l) => l.href === file) + 1}`, title: h1, lead, visual, extra: layernav(p, file) });

page('platform/frontend.html', 'Player Front End & Mobile Apps | Games Link',
  'A fast, mobile-first player website and native iOS and Android apps, themed to your brand and translated for every market.',
  (p) => `
  ${pHero(p, 'platform/frontend.html', 'Front end & apps', 'A player experience that looks like your brand.', 'A mobile-first website and native apps, themed to your brand, translated for every market and managed from the back office without a release.', M.devices)}
  <section class="section" aria-labelledby="f-h">
    <div class="wrap">
      ${sectionHead('Features', 'Designed for phones first', 'Most players in the region play on mobile, so every screen is built and tested on mid-range phones first.', 'f-h')}
      ${bento([
        { cls: 'b-tall', icon: 'phone', title: 'Native apps', text: 'iOS and Android apps under your brand, plus an installable web app.', visual: M.phone },
        { cls: 'b-wide', icon: 'lang', title: 'Every language you sell in', text: 'English, Chinese, Malay, Thai, Vietnamese and more, switched per market, with local currency formats.', list: ['Translations managed in the back office', 'Per-market lobbies and banners', 'Local date, number and currency formats'] },
        { icon: 'cpu', title: 'Fast on slow networks', text: 'Light pages and cached assets keep load times low on mobile data.' },
        { icon: 'bell', title: 'Push & in-app messages', text: 'Promotions and account alerts sent to the right segment.' },
        { cls: 'b-half', icon: 'lock', title: 'Secure sign-in', text: 'OTP, device checks and optional two-factor for players.' },
        { cls: 'b-half', icon: 'eye', title: 'Responsible gaming built in', text: 'Deposit limits, session reminders and self-exclusion on every page.' },
      ])}
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'No-code editing', title: 'Change the look without a release', text: 'Your team updates branding, banners and lobby order from the back office. Changes go live in minutes, with a preview first.', list: ['Draft and preview before publishing', 'Per-market banners and lobbies', 'Scheduled promotions'], visual: M.theme })}</div>
  </section>
  ${pager(p, 'platform/frontend.html')}
  ${ctaBand(p, 'See the player experience', 'We will show the site and apps on desktop and mobile, themed with your logo.')}`);

page('platform/back-office.html', 'Back Office, Agent System & Risk | Games Link',
  'One console for players, agents, risk and reporting, with roles and permissions for every team member.',
  (p) => `
  ${pHero(p, 'platform/back-office.html', 'Back office & agents', 'Run the whole operation from one console.', 'Players, multi-level agents, risk, KYC and live reports in one back office, with roles and permissions for every member of your team.', M.tree)}
  <section class="section" aria-labelledby="f-h">
    <div class="wrap">
      ${sectionHead('Features', 'Everything your operations team touches', '', 'f-h')}
      ${rowsx([
        ['users', 'Player management', 'Profiles, balances, limits, notes and full activity history in one view.'],
        ['layers', 'Agent & affiliate tree', 'Unlimited levels, commission rules per agent and automatic settlements.'],
        ['eye', 'Risk & fraud', 'Duplicate accounts, bonus abuse and unusual betting flagged as it happens.'],
        ['file', 'KYC', 'Document upload, review queues and a full approval history.'],
        ['chart', 'Live reports', 'GGR, deposits, retention and agent performance, exportable any time.'],
        ['lock', 'Audit log', 'Every staff action recorded with who, what and when.'],
      ])}
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'Risk', title: 'Catch problems before they cost you', text: 'Rules and alerts surface suspicious behaviour in real time, and your team acts from the same screen.', list: ['Device and IP matching', 'Configurable rules per market', 'Responsible gaming limits'], visual: M.risk })}</div>
  </section>
  <section class="section" aria-labelledby="roles-h">
    <div class="wrap">
      ${sectionHead('Roles', 'Each team sees what it needs', 'Permissions are set per role, and can be narrowed per person.', 'roles-h')}
      ${table(['Permission', 'Admin', 'Finance', 'Support', 'Agent'], [
        ['View player profiles', 'Yes', 'Yes', 'Yes', 'Own players'], ['Adjust balances', 'Yes', 'Yes', '', ''], ['Approve withdrawals', 'Yes', 'Yes', '', ''],
        ['Create bonuses', 'Yes', '', '', ''], ['Reply to players', 'Yes', '', 'Yes', ''], ['See commission reports', 'Yes', 'Yes', '', 'Own only'],
      ])}
    </div>
  </section>
  ${pager(p, 'platform/back-office.html')}
  ${ctaBand(p, 'Walk through the back office', 'See players, agents and risk tools with sample data from your market.')}`);

page('platform/payments.html', 'Payments: Deposits, Withdrawals & Reconciliation | Games Link',
  'Local deposit and withdrawal methods for each market, automatic matching and a step-by-step approval flow for payouts.',
  (p) => `
  ${pHero(p, 'platform/payments.html', 'Payments', 'Local payments, matched automatically.', 'The deposit and withdrawal methods players in each market expect, matched to the right account in seconds and paid out through an approval flow you control.', M.pay)}
  <section class="section" aria-labelledby="m-h">
    <div class="wrap">
      ${sectionHead('By market', 'Methods players already use', 'The final list for your brand depends on your licence and the payment providers available in each market.', 'm-h')}
      <div class="mkts">${[
        ['Malaysia', 'MYR', ['Online banking', 'National QR', 'E-wallets', 'USDT']],
        ['Thailand', 'THB', ['Bank transfer', 'QR payment', 'E-wallets', 'USDT']],
        ['Vietnam', 'VND', ['Bank transfer', 'QR payment', 'E-wallets', 'USDT']],
        ['Philippines', 'PHP', ['Bank transfer', 'E-wallets', 'Over the counter', 'USDT']],
        ['Indonesia', 'IDR', ['Bank transfer', 'Virtual account', 'E-wallets', 'USDT']],
        ['Other markets', 'multi', ['Cards', 'Bank transfer', 'Crypto', 'On request']],
      ].map(([m, c, l]) => `<div class="mkt reveal"><h4>${m}<span>${c}</span></h4><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'Payouts', title: 'Withdrawals approved in steps', text: 'Every withdrawal passes an automatic risk check, then the approvals you set: by amount, by player group or by method.', list: ['Automatic wagering and risk checks', 'Second approver above your threshold', 'Full history on every payout'], visual: M.flow })}</div>
  </section>
  <section class="section photoband photoband--soft" aria-labelledby="s-h">${photo(p, 'phonepay', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('Behind the scenes', 'Reconciliation and security', '', 's-h')}
      ${bento([
        { cls: 'b-half', icon: 'swap', title: 'Auto-reconciliation', text: 'Incoming payments matched to players automatically. Duplicates and mismatches go to a review queue.' },
        { cls: 'b-half', icon: 'plug', title: 'Bring your own provider', text: 'On Turnkey, connect your own payment providers next to ours, with routing rules per method.' },
        { cls: 'b-half', icon: 'chart', title: 'Cash-flow reports', text: 'Deposits, withdrawals and fees by method, market and day, ready for your finance team.' },
        { cls: 'b-half', icon: 'lock', title: 'Secure by design', text: 'Encrypted data, signed callbacks from providers and an audit trail on every change.' },
      ])}
    </div>
  </section>
  ${pager(p, 'platform/payments.html')}
  ${ctaBand(p, 'Check payment coverage', 'Tell us your markets and we will confirm the deposit and payout methods available.')}`);

page('platform/infrastructure.html', 'Infrastructure & Security: DDoS Protection, CDN, Failover | Games Link',
  'Multi-region cloud hosting behind an edge network with DDoS mitigation, global CDN, cross-border routing and automatic failover.',
  (p) => `
  ${pHero(p, 'platform/infrastructure.html', 'Infrastructure & security', 'Built to stay online.', 'Multi-region cloud hosting behind an edge network that absorbs attacks and keeps play fast across borders, watched by our engineers around the clock.', M.status)}
  <section class="section" aria-labelledby="f-h">
    <div class="wrap">
      ${sectionHead('Features', 'Layers of protection', '', 'f-h')}
      ${rowsx([
        ['shield', 'DDoS & bot mitigation', 'Volumetric and application-layer attacks filtered at the edge.'],
        ['server', 'Global CDN', 'Lobbies, images and game assets served close to every player.'],
        ['route', 'Cross-border routing', 'Optimised routes so live tables stay smooth between countries.'],
        ['swap', 'Multi-region failover', 'Traffic moves to a healthy region automatically if one fails.'],
        ['lock', 'Encryption & backups', 'Data encrypted in transit and at rest, backed up daily.'],
        ['bell', '24/7 monitoring', 'Engineers on call for every region, every hour of the day.'],
      ])}
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'Performance', title: 'Fast wherever your players are', text: 'Edge nodes close to your players cut load times and keep live video smooth, even on mobile networks.', list: ['Latency tracked per region', 'Automatic scaling for traffic peaks', 'Attack traffic dropped before it reaches you'], visual: M.bars })}</div>
  </section>
  <section class="section photoband photoband--soft" aria-labelledby="inc-h">${photo(p, 'racks', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('Incident response', 'When something goes wrong', '', 'inc-h')}
      <div class="journey">
        <div class="reveal"><h3>Detect</h3><p>Monitoring spots the problem, usually before players do.</p></div>
        <div class="reveal"><h3>Alert</h3><p>The on-call engineer is paged straight away.</p></div>
        <div class="reveal"><h3>Mitigate</h3><p>Attacks are filtered, faulty nodes taken out of rotation.</p></div>
        <div class="reveal"><h3>Fail over</h3><p>If needed, traffic moves to a healthy region.</p></div>
        <div class="reveal"><h3>Report</h3><p>You get a written summary of what happened and the fix.</p></div>
      </div>
    </div>
  </section>
  ${pager(p, 'platform/infrastructure.html')}
  ${ctaBand(p, 'Talk to our infrastructure team', 'Ask about regions, protection and how we handle traffic for your markets.')}`);

page('platform/operations.html', 'Operations & Growth: Bonuses, CRM, VIP | Games Link',
  'Bonus engine, player segments, CRM messages, VIP levels and campaign reporting to acquire and retain players.',
  (p) => `
  ${pHero(p, 'platform/operations.html', 'Operations & growth', 'Tools to grow and keep your players.', 'A bonus engine, player segments, CRM messages and VIP tiers, with reports that show which campaigns actually pay back.', M.camp)}
  <section class="section photoband photoband--soft" aria-labelledby="j-h">${photo(p, 'streets', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('Player lifecycle', 'A tool for every stage', '', 'j-h')}
      <div class="journey">
        <div class="reveal"><h3>Acquire</h3><p>Referral links, affiliate tracking and agent codes.</p></div>
        <div class="reveal"><h3>Onboard</h3><p>Welcome offers and first-week missions.</p></div>
        <div class="reveal"><h3>Engage</h3><p>Tournaments, reloads and personalised messages.</p></div>
        <div class="reveal"><h3>Reward</h3><p>VIP tiers, cashback and dedicated hosts.</p></div>
        <div class="reveal"><h3>Win back</h3><p>Triggers for players who go quiet.</p></div>
      </div>
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'VIP', title: 'Treat your best players differently', text: 'Set tiers, perks and promotion rules, and assign hosts to your top players. Players move between tiers automatically.', list: ['Tier rules on deposits, turnover or activity', 'Perks per tier: cashback, limits, hosts', 'VIP reports by tier and by host'], visual: M.vip })}</div>
  </section>
  <section class="section" aria-labelledby="t-h">
    <div class="wrap">
      ${sectionHead('Toolkit', 'Growth tools in the box', '', 't-h')}
      ${bento([
        { icon: 'gift', title: 'Bonus engine', text: 'Welcome, reload, cashback and free spins with wagering rules and caps.' },
        { icon: 'users', title: 'Segments', text: 'Group players by value, activity, game type or market.' },
        { icon: 'bell', title: 'CRM messages', text: 'Email, SMS and in-app messages triggered by behaviour.' },
        { cls: 'b-half', icon: 'star', title: 'Tournaments & missions', text: 'Leaderboards and daily missions that bring players back.' },
        { cls: 'b-half', icon: 'chart', title: 'Campaign reporting', text: 'Cost, uptake and return for every campaign and channel.' },
      ])}
    </div>
  </section>
  ${pager(p, 'platform/operations.html')}
  ${ctaBand(p, 'Plan your growth programme', 'See the bonus engine, VIP tiers and campaign reports with your own scenarios.')}`);

/* ---------- GAMES ---------- */
page('games.html', 'Game Content & Categories | Games Link',
  'Live casino, slots, sports betting, lottery, card games, esports, fishing and crash games through one Games Link integration.',
  (p) => `
  ${pageHero(p, { trail: [['Games']], eyebrow: 'Game content', title: 'Every game category, one integration.', lead: 'Live casino, slots, sports and more from one connection. Your lobby shows what each market wants, and you decide what is switched on.', visual: M.lobby, actions: `<a class="btn btn--primary" href="${p}demo.html">Request the game list ${ic('arrow')}</a><a class="btn btn--ghost" href="${p}solutions/api.html">Integrate via API</a>` })}
  <section class="section photoband photoband--soft photoband--pitch" aria-labelledby="mos-h">${photo(p, 'pitchnight', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('Game content', 'From the stadium to the screen', 'Players move between sports, live tables and casual games in the same session. Keeping every vertical in one lobby, behind one account and one wallet, means they never have to leave your brand to find what they want next.', 'mos-h')}
      ${rowsx([
        ['game', 'One account, every vertical', 'One login and one balance across sports, live tables, slots and arcade games.'],
        ['users', 'Suggest the next game', 'Use player segments in the back office to put the right category in front of the right player.'],
        ['clock', 'Ready for match day', 'Traffic peaks around big fixtures; the platform scales so the whole lobby stays fast.'],
        ['toggle', 'Your mix, per market', 'Lead with sports in one country and live tables in another, without a new release.'],
      ])}
    </div>
  </section>
  <section class="section" aria-labelledby="cat-h">
    <div class="wrap">
      ${sectionHead('Categories', 'What your players can play', '', 'cat-h')}
      <div class="games__grid">
        ${GAMES.map(([n, d, a, b], i) => `<article class="game reveal${i === 0 ? ' game--tall' : ''}${[2, 6, 7].includes(i) ? ' game--wide' : ''}" style="--g: linear-gradient(150deg, ${a}, ${b})"><svg class="game__art" viewBox="0 0 120 120" aria-hidden="true">${GAME_ART[i]}</svg><h3>${n.replace('&', '&amp;')}</h3><p>${d}</p></article>`).join('')}
      </div>
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap">${split({ eyebrow: 'Content management', title: 'You decide what each market sees', text: 'Turn providers and categories on or off per market and currency, reorder lobbies and feature new releases, all from the back office.', list: ['Per-market availability', 'New titles added as providers release them', 'Reports by provider and category'], visual: M.catalogue })}</div>
  </section>
  <section class="section photoband photoband--soft" aria-labelledby="fair-h">${photo(p, 'crowd', '100vw', ' class="photoband__img"')}
    <div class="wrap">
      ${sectionHead('Fair play', 'Content your licence can rely on', '', 'fair-h')}
      ${rowsx([
        ['shield', 'Tested game maths', 'Content comes from providers whose games carry independent RNG testing.'],
        ['eye', 'RTP shown per game', 'Return-to-player figures visible in the catalogue and to players.'],
        ['file', 'Round history', 'Every round recorded and replayable for disputes.'],
        ['lock', 'Responsible gaming', 'Session reminders, deposit limits and self-exclusion built in.'],
      ])}
    </div>
  </section>
  ${ctaBand(p, 'Get the full provider list', 'We share every provider and title, with RTP and market availability, during your demo.')}`);

/* ---------- ABOUT ---------- */
page('about.html', 'About Games Link | Platform Technology, Malaysia',
  'Games Link Sdn. Bhd. is a Malaysian company, incorporated in 2005, that builds and operates iGaming platform technology for licensed operators.',
  (p) => `
  ${pageHero(p, { trail: [['About']], eyebrow: 'About us', title: 'The team behind the platform.', visual: apacMap(), lead: `${COMPANY} builds and operates iGaming platform technology for licensed operators across Asia-Pacific. We are a B2B company: we do not offer gaming to players.` })}
  <section class="section" style="padding-top:0">
    <div class="wrap"><div class="facts reveal">
      <div><small>Registered name</small><strong>${COMPANY}</strong></div>
      <div><small>Company no.</small><strong>${REG}</strong></div>
      <div><small>Incorporated</small><strong>2005, Malaysia</strong></div>
    </div></div>
  </section>
  ${statement('We build the technology. <em>Operators</em> build the brands. That split is the whole company.', photo(p, 'laptop', '100vw', ' class="photoband__img"'))}
  <section class="section section--alt" aria-labelledby="teams-h">
    <div class="wrap">
      ${sectionHead('Our teams', 'Who you will work with', '', 'teams-h')}
      ${bento([
        { cls: 'b-half', icon: 'code', title: 'Engineering', text: 'Builds and maintains every platform layer, from the player site to the wallet.' },
        { cls: 'b-half', icon: 'server', title: 'Infrastructure & NOC', text: 'Runs hosting, edge protection and 24/7 monitoring across regions.' },
        { cls: 'b-half', icon: 'users', title: 'Account management', text: 'Your named contact for launches, changes and questions.' },
        { cls: 'b-half', icon: 'shield', title: 'Compliance', text: 'Keeps reporting, KYC and responsible gaming tools in line with licence requirements.' },
      ])}
    </div>
  </section>
  <section class="section" aria-labelledby="val-h">
    <div class="wrap">
      ${sectionHead('Principles', 'How we work', '', 'val-h')}
      ${rowsx([
        ['shield', 'Business clients only', 'We supply technology to businesses, never to players.'],
        ['clock', 'Fix first, explain after', 'When something breaks, restoring service comes first; a written report follows.'],
        ['code', 'Updates included', 'Platform improvements reach every client at no extra cost.'],
        ['users', 'People, not tickets', 'You always know who is handling your request.'],
      ])}
    </div>
  </section>
  ${ctaBand(p, 'Talk to the team', 'Questions about the company, partnerships or the platform? We reply within one business day.')}`);

/* ---------- FORMS ---------- */
const field = (id, label, input, req = true, full = false) => `<div class="field${full ? ' full' : ''}"><label for="${id}">${label}${req ? ' <i>*</i>' : ''}</label>${input}${req ? `<p class="field__err" hidden>Please fill in ${label.toLowerCase()}.</p>` : ''}</div>`;
const select = (id, name, opts) => `<select id="${id}" name="${name}" required><option value="">Choose one</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
const consent = (p) => `<div class="full"><label class="check"><input type="checkbox" data-consent required> <span>I agree that Games Link may use these details to reply to me, as described in the <a href="${p}privacy.html">privacy notice</a>.</span></label><p class="field__err" data-consent-err hidden>Please tick the box so we can reply.</p></div>`;
const channels = `<div class="channels">
  <a class="channel" href="mailto:${EMAIL}"><span class="channel__icon">${ic('mail')}</span><span><small>Sales &amp; general enquiries</small><strong>${EMAIL}</strong></span></a>
  <div class="channel"><span class="channel__icon">${ic('clock')}</span><span><small>Response time</small><strong>Within one business day</strong></span></div>
  <div class="channel"><span class="channel__icon">${ic('building')}</span><span><small>Company</small><strong>${COMPANY}, Malaysia</strong></span></div>
</div>`;

page('contact.html', 'Contact Games Link | Sales & Support',
  'Contact Games Link for sales, partnerships or technical support. We reply within one business day.',
  (p) => `
  <section class="phero" aria-labelledby="page-h">
    <div class="wrap contact__grid">
      <div>
        ${crumbs(p, [['Contact']])}
        <span class="eyebrow">Contact</span>
        <h1 id="page-h">Get in touch</h1>
        <p class="phero__lead">Sales, partnerships or technical support: send a message and the right person will reply within one business day.</p>
        ${channels}
      </div>
      <form class="form bracket" data-mailform data-subject-prefix="[Website]" novalidate>
        <h2 style="font-size:22px;grid-column:1/-1">Send us a message</h2>
        ${field('f-name', 'Full name', '<input id="f-name" name="Name" autocomplete="name" required>')}
        ${field('f-email', 'Email', '<input id="f-email" name="Email" type="email" autocomplete="email" required>')}
        ${field('f-tg', 'Telegram', '<input id="f-tg" name="Telegram" placeholder="@username">', false)}
        ${field('f-subject', 'Subject', select('f-subject', 'Subject', ['Sales', 'White Label', 'Turnkey', 'Game API', 'Partnership', 'Technical support', 'Other']))}
        ${field('f-msg', 'Message', '<textarea id="f-msg" name="Message" required></textarea>', true, true)}
        ${consent(p)}
        <div class="full form__foot"><button class="btn btn--primary" type="submit">Send message ${ic('arrow')}</button><p class="form__status" role="status"></p></div>
      </form>
    </div>
  </section>`);

page('demo.html', 'Request a Demo | Games Link',
  'Book a live demo of the Games Link iGaming platform: player front end, back office, payments and game content.',
  (p) => `
  <section class="phero" aria-labelledby="page-h">
    <div class="wrap contact__grid">
      <div>
        ${crumbs(p, [['Request a demo']])}
        <span class="eyebrow">Live demo</span>
        <h1 id="page-h">See the platform in action</h1>
        <p class="phero__lead">A 45-minute walkthrough with our team, tailored to your markets and the model you are considering.</p>
        ${ticks(['Player site and apps on desktop and mobile', 'Back office: players, agents, risk and reports', 'Payments, bonuses and the game catalogue for your markets', 'Pricing and next steps for your chosen model'])}
        <div style="margin-top:32px">${channels}</div>
      </div>
      <form class="form bracket" data-mailform data-subject-prefix="[Demo request]" novalidate>
        <h2 style="font-size:22px;grid-column:1/-1">Request your demo</h2>
        ${field('d-name', 'Full name', '<input id="d-name" name="Name" autocomplete="name" required>')}
        ${field('d-company', 'Company', '<input id="d-company" name="Company" autocomplete="organization" required>')}
        ${field('d-email', 'Work email', '<input id="d-email" name="Email" type="email" autocomplete="email" required>')}
        ${field('d-tg', 'Telegram', '<input id="d-tg" name="Telegram" placeholder="@username">', false)}
        ${field('d-model', 'Model of interest', select('d-model', 'Model', ['White Label', 'Turnkey', 'Game API & Aggregation', 'Not sure yet']))}
        ${field('d-when', 'Planned launch', select('d-when', 'Planned launch', ['Within 1 month', '1–3 months', '3–6 months', 'Just exploring']))}
        ${field('d-markets', 'Target markets', '<input id="d-markets" name="Markets" placeholder="e.g. Thailand, Vietnam" required>', true, true)}
        ${field('d-msg', 'Anything else we should know', '<textarea id="d-msg" name="Notes"></textarea>', false, true)}
        ${consent(p)}
        <div class="full form__foot"><button class="btn btn--primary" type="submit">Request a demo ${ic('arrow')}</button><p class="form__status" role="status"></p></div>
      </form>
    </div>
  </section>`);

page('privacy.html', 'Privacy Notice | Games Link', 'How Games Link Sdn. Bhd. handles personal data sent through its website.',
  (p) => `
  ${pageHero(p, { trail: [['Privacy notice']], eyebrow: 'Legal', title: 'Privacy notice', lead: `${COMPANY}, company no. ${REG}, handles personal data in line with Malaysia's Personal Data Protection Act 2010.`, actions: '' })}
  <section class="section" style="padding-top:0">
    <div class="wrap" style="max-width:820px">
      ${rowsx([
        ['file', 'What we collect', 'When you use a form on this site or email us: your name, email, company, Telegram handle if given, and your message.'],
        ['target', 'How we use it', 'Only to reply to your enquiry, arrange a demo and prepare a proposal. We do not sell it or share it for marketing.'],
        ['clock', 'How long we keep it', 'As long as needed for your enquiry and any business relationship that follows, then it is deleted.'],
        ['key', 'Your rights', `Ask to see, correct or delete your data by writing to ${EMAIL}.`],
      ])}
    </div>
  </section>`);


page('terms.html', 'Terms of Use | Games Link', 'The terms that apply when you use the Games Link Sdn. Bhd. website.',
  (p) => `
  ${pageHero(p, { trail: [['Terms of use']], eyebrow: 'Legal', title: 'Terms of use', lead: `These terms apply to your use of this website, run by ${COMPANY}, company no. ${REG}. By using the site you accept them.`, actions: '' })}
  <section class="section" style="padding-top:0">
    <div class="wrap" style="max-width:820px">
      ${rowsx([
        ['building', 'Business use only', 'This website describes software and services for businesses. It is not a gaming site: nothing here lets anyone place a bet or play for money.'],
        ['file', 'Information, not an offer', 'Content on this site is general information about our products. It is not a contract or a binding offer. Services, features and prices are agreed in a written agreement.'],
        ['eye', 'Sample data', 'Screens, figures, game names and statistics shown in previews are examples to explain how the platform works. They are not real results or real players.'],
        ['lock', 'Our content', 'The text, design, graphics and code of this site belong to Games Link or are used with permission. Do not copy or reuse them without our written consent.'],
        ['route', 'Links to other sites', 'Links to third-party websites are for convenience. We are not responsible for their content or their privacy practices.'],
        ['shield', 'Liability', 'We work to keep the site accurate and available, but we do not guarantee it is error-free or always online. To the extent the law allows, we are not liable for loss caused by relying on this site.'],
        ['pin', 'Governing law', 'These terms are governed by the laws of Malaysia.'],
        ['mail', 'Questions and changes', `We may update these terms at any time; the version on this page applies. Questions: ${EMAIL}.`],
      ])}
    </div>
  </section>`);

page('responsible-gaming.html', 'Responsible Gaming | Games Link', 'How the Games Link platform supports responsible gaming: limits, reminders, self-exclusion, age checks and reporting for operators.',
  (p) => `
  ${pageHero(p, { trail: [['Responsible gaming']], eyebrow: 'Responsible gaming', title: 'Play should stay play.', lead: 'We are a B2B technology provider and do not offer gaming to players. We build the tools our operator clients need to protect their players, and we expect every client to use them.', actions: '' })}
  <section class="section" style="padding-top:0">
    <div class="wrap">
      ${sectionHead('In the platform', 'Tools every operator gets', 'Built into the player site and the back office, switched on per market.')}
      ${rowsx([
        ['wallet', 'Deposit limits', 'Players set daily, weekly or monthly limits. Lowering a limit applies at once; raising it only after a cooling-off period.'],
        ['clock', 'Session reminders', 'Reality checks show how long a player has been playing and what they have spent.'],
        ['lock', 'Self-exclusion and time-outs', 'Players can take a break or close their account for a set period. Excluded players cannot log in or receive marketing.'],
        ['users', 'Age and identity checks', 'KYC checks at sign-up and before withdrawals keep under-age players out.'],
        ['bell', 'Risk alerts', 'The back office flags signs of harmful play, such as sudden spikes in deposits or long sessions, so staff can step in.'],
        ['chart', 'Reporting', 'Limit, exclusion and intervention records are kept and exportable for licence and regulator reporting.'],
      ])}
    </div>
  </section>
  <section class="section section--alt">
    <div class="wrap" style="max-width:820px">
      ${sectionHead('Getting help', 'If gambling stops being fun', '')}
      ${rowsx([
        ['eye', 'Warning signs', 'Chasing losses, spending more than planned, borrowing to gamble, hiding it from others or feeling anxious when not playing.'],
        ['users', 'Talk to someone', 'Free, confidential support is available. <a href="https://www.gamblersanonymous.org/" rel="noopener">Gamblers Anonymous</a> runs meetings in many countries, and local health services can point you to help nearby.'],
        ['shield', 'Use the tools', 'If you play on a site that runs on our platform, its limits and self-exclusion options are in your account settings.'],
      ])}
    </div>
  </section>
  ${ctaBand(p, 'Questions about player protection?', 'Ask us how the responsible gaming tools work for your markets and licence.')}`);

/* ------------------------------------------------------------------ write */
for (const pg of pages) {
  const depth = pg.file.split('/').length - 1;
  const p = '../'.repeat(depth);
  const html = head(p, pg) + nav(p, pg.file) + `\n<main id="main">${pg.body(p)}\n</main>` + footer(p);
  const out = path.join(ROOT, pg.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', pg.file);
}
