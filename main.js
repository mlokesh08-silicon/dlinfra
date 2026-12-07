// ===== Company details: edit here and every page updates =====
const DL = {
  phones: ['+91 81429 32999', '+91 91823 12959'],
  whatsapp: '918142932999', // country code + number, digits only
  email: 'dlinfra2017@gmail.com',
  address: 'D.No. 4-5-29/38/3, 3/7th Lane, Vidya Nagar, Guntur – 522 007, Andhra Pradesh',
  tagline: 'Where Structure Meets Artistry',
};
const tel = p => 'tel:' + p.replace(/\s/g, '');

const PAGES = [
  ['index.html', 'Home'], ['about.html', 'About'], ['projects.html', 'Projects'],
  ['careers.html', 'Careers'], ['contact.html', 'Contact'],
];
const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

// ===== Header =====
document.getElementById('site-header').outerHTML = `
<div class="topbar"><div class="wrap">
  <span>📍 ${DL.address}</span>
  <span class="hide-sm">📞 <a href="${tel(DL.phones[0])}">${DL.phones[0]}</a> &nbsp;·&nbsp; ✉️ <a href="mailto:${DL.email}">${DL.email}</a></span>
</div></div>
<header class="site"><div class="wrap">
  <a href="index.html" class="brand" aria-label="DL Infra home"><img src="assets/logo.jpg" alt="DL Infra logo"></a>
  <nav id="nav"><ul>${PAGES.map(([h, t]) => `<li><a href="${h}"${h === here ? ' class="active"' : ''}>${t}</a></li>`).join('')}</ul></nav>
  <a href="contact.html" class="btn btn-primary nav-cta">Get in Touch</a>
  <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span><span></span></button>
</div></header>`;

// ===== Footer =====
document.getElementById('site-footer').outerHTML = `
<footer class="site"><div class="wrap">
  <div class="foot-grid">
    <div>
      <a href="index.html" class="brand"><img src="assets/logo.jpg" alt="DL Infra"></a>
      <p class="tagline">${DL.tagline}</p>
      <p>Infrastructure, public works and urban art for municipal corporations, government bodies and private clients across Andhra Pradesh.</p>
    </div>
    <div><h5>Quick Links</h5><ul>${PAGES.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
    <div><h5>What We Do</h5><ul><li>Wall Art &amp; Murals</li><li>Road Marking &amp; Safety</li><li>Road Laying &amp; Public Works</li><li>Railway Platforms</li><li>Hospital Branding</li></ul></div>
    <div><h5>Reach Us</h5>
      <p style="margin-bottom:12px">${DL.address.replace(', Guntur', ',<br>Guntur')}</p>
      ${DL.phones.map(p => `<a href="${tel(p)}" style="display:block">📞 ${p}</a>`).join('')}
      <a href="mailto:${DL.email}" style="display:block">✉️ ${DL.email}</a>
    </div>
  </div>
  <div class="copy">
    <span>© ${new Date().getFullYear()} DL Infra. All rights reserved.</span>
    <nav><a href="terms.html">Terms &amp; Conditions</a><a href="privacy.html">Privacy Policy</a></nav>
  </div>
</div></footer>`;

// ===== Floating WhatsApp button =====
document.body.insertAdjacentHTML('beforeend', `
<a class="wa-float" href="https://wa.me/${DL.whatsapp}?text=${encodeURIComponent('Hello DL Infra, I would like to enquire about a project.')}"
   target="_blank" rel="noopener" aria-label="Chat with DL Infra on WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6 0-5.9 4.9-10.7 11-10.7s11 4.8 11 10.7-4.9 10.9-10.9 10.9zm6-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>
  <span>Chat on WhatsApp</span>
</a>`);

// ===== Mobile menu =====
const nav = document.getElementById('nav');
document.getElementById('burger').onclick = () => nav.classList.toggle('open');

// ===== Reveal on scroll =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Counters =====
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const b = e.target, end = +b.dataset.count, suf = b.querySelector('span')?.outerHTML || '';
  let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1);
    b.innerHTML = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); cio.unobserve(b);
}));
document.querySelectorAll('[data-count]').forEach(b => cio.observe(b));

// ===== Project filters =====
const filters = document.getElementById('filters');
if (filters) filters.addEventListener('click', e => {
  const f = e.target.dataset.f; if (!f) return;
  filters.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === e.target));
  document.querySelectorAll('.proj').forEach(p => p.classList.toggle('hide', f !== 'all' && !p.dataset.cat.includes(f)));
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
  const show = n => { const v = visible(); i = (n + v.length) % v.length; const it = v[i];
    lb.querySelector('img').src = it.querySelector('img').src; lb.querySelector('p').textContent = it.querySelector('h4').textContent; };
  items.forEach(it => it.addEventListener('click', () => { show(visible().indexOf(it)); lb.classList.add('open'); }));
  lb.querySelector('.lb-close').onclick = () => lb.classList.remove('open');
  lb.querySelector('.lb-prev').onclick = () => show(i - 1);
  lb.querySelector('.lb-next').onclick = () => show(i + 1);
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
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
