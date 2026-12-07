document.documentElement.classList.add('js');

// ===== Company details: edit here and every page updates =====
const DL = {
  phones: ['+91 81429 32999', '+91 91823 12959'],
  email: 'dlinfra2017@gmail.com',
  address: 'D.No. 4-5-29/38/3, 3/7th Lane, Vidya Nagar, Guntur – 522 007, Andhra Pradesh',
  tagline: 'Where Structure Meets Artistry',
};
const tel = p => 'tel:' + p.replace(/\s/g, '');

const PAGES = [
  ['/', 'Home'], ['about', 'About'], ['projects', 'Projects'],
  ['careers', 'Careers'], ['contact', 'Contact'],
];
const page = p => (p.replace(/\/$/, '').split('/').pop() || 'index').toLowerCase().replace(/\.html$/, '');
const here = page(location.pathname);

// ===== Header =====
document.getElementById('site-header').outerHTML = `
<header class="site"><div class="wrap">
  <a href="/" class="brand" aria-label="DL Infra home"><img src="assets/logo.png" alt="DL Infra logo"></a>
  <nav id="nav"><ul>${PAGES.map(([h, t]) => `<li><a href="${h}"${page(h) === here ? ' class="active" aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
  <button class="burger" id="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header>`;

// ===== Footer =====
document.getElementById('site-footer').outerHTML = `
<footer class="site"><div class="wrap">
  <div class="foot-grid">
    <div>
      <a href="/" class="brand"><img src="assets/logo.png" alt="DL Infra"></a>
      <p class="tagline">${DL.tagline}</p>
      <p>Infrastructure, public works and urban art for municipal corporations, government bodies and private clients across Andhra Pradesh.</p>
    </div>
    <div><h5>Quick Links</h5><ul>${PAGES.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
    <div><h5>What We Do</h5><ul><li>Wall Art &amp; Murals</li><li>Road Marking &amp; Safety</li><li>CC Roads &amp; Public Works</li><li>Railway Platforms</li><li>Interiors &amp; Branding</li><li>Fountains &amp; Residential</li></ul></div>
    <div><h5>Reach Us</h5>
      <p style="margin-bottom:12px">${DL.address.replace(', Guntur', ',<br>Guntur')}</p>
      ${DL.phones.map(p => `<a href="${tel(p)}" style="display:block">📞 ${p}</a>`).join('')}
      <a href="mailto:${DL.email}" style="display:block">✉️ ${DL.email}</a>
    </div>
  </div>
  <div class="copy">
    <span>© ${new Date().getFullYear()} DL Infra. All rights reserved.</span>
    <nav><a href="terms">Terms &amp; Conditions</a><a href="privacy">Privacy Policy</a></nav>
  </div>
</div></footer>`;

// ===== Mobile menu =====
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== Reveal on scroll =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Counters =====
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const b = e.target, end = +b.dataset.count, suf = b.querySelector('span')?.outerHTML || '';
  b.innerHTML = '0' + suf;
  let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1);
    b.innerHTML = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(b);
}));
document.querySelectorAll('[data-count]').forEach(b => cio.observe(b));

// ===== Project filters =====
const filters = document.getElementById('filters');
if (filters) filters.addEventListener('click', e => {
  const f = e.target.dataset.f; if (!f) return;
  filters.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === e.target); b.setAttribute('aria-pressed', b === e.target); });
  document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', f !== 'all' && !p.dataset.cat.split(' ').includes(f)));
});

// ===== Lightbox =====
const items = [...document.querySelectorAll('.proj[data-lightbox]')];
if (items.length) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `<button class="lb-close" aria-label="Close">✕</button><button class="lb-prev" aria-label="Previous">‹</button><button class="lb-next" aria-label="Next">›</button><img alt=""><p></p>`;
  document.body.append(lb);
  let i = 0;
  const visible = () => items.filter(x => !x.classList.contains('hide'));
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Project photo');
  let opener = null;
  const show = n => { const v = visible(); i = (n + v.length) % v.length; const it = v[i], img = lb.querySelector('img');
    img.src = it.querySelector('img').src; img.alt = it.querySelector('img').alt; lb.querySelector('p').textContent = it.querySelector('h4').textContent; };
  const close = () => { lb.classList.remove('open'); document.body.classList.remove('lb-lock'); opener?.focus(); };
  items.forEach(it => it.addEventListener('click', e => { e.preventDefault(); opener = it; show(visible().indexOf(it));
    lb.classList.add('open'); document.body.classList.add('lb-lock'); lb.querySelector('.lb-close').focus(); }));
  lb.querySelector('.lb-close').onclick = close;
  lb.querySelector('.lb-prev').onclick = () => show(i - 1);
  lb.querySelector('.lb-next').onclick = () => show(i + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
}

// ===== Forms → open email app with the details filled in =====
document.querySelectorAll('form[data-mail]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const body = [...d.entries()].filter(([, v]) => typeof v === 'string')
    .map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join('\n');
  location.href = `mailto:${DL.email}?subject=${encodeURIComponent(form.dataset.mail + ' – ' + (d.get('name') || ''))}&body=${encodeURIComponent(body)}`;
  form.querySelector('.form-ok').style.display = 'block';
}));
