import { config } from './projects.js';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initSocial() {
  const urls = {
    ...config,
    email: config.email && `mailto:${config.email}`,
    whatsapp: config.whatsapp && `https://wa.me/${config.whatsapp}`,
    telegram: config.telegram && `https://t.me/${config.telegram}`
  };
  $$('[data-social]').forEach(a => {
    const url = urls[a.dataset.social];
    if (!url) { a.hidden = true; return; }
    a.href = url;
    if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
  });
}

export function initNav() {
  const menu = $('#menu'), burger = $('.burger');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  // يقفل المنيو لو لمستي أي مكان برّاها
  document.addEventListener('pointerdown', e => {
    if (!menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });

  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    $$('#menu a:not(.btn)').forEach(a => a.classList.toggle('active', a.hash === `#${entry.target.id}`));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
    $('#top').hidden = scrollY < 600;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('#top').addEventListener('click', () => scrollTo({ top: 0 }));
}

export function initEffects() {
  const img = $('#photo');
  const fallback = () => { img.hidden = true; $('.initials').removeAttribute('aria-hidden'); };
  img.addEventListener('error', fallback);
  if (img.complete && !img.naturalWidth) fallback();

  if (calm) return;
  const roles = ['Front-End Developer', 'Creative Web Developer', 'Computer Science Student', 'Lifelong Learner'];
  const role = $('#role');
  let i = 0;
  setInterval(() => {
    role.textContent = roles[++i % roles.length];
    role.classList.remove('swap'); void role.offsetWidth; role.classList.add('swap');
  }, 2800);

  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); seen.unobserve(e.target); }
  }));
  $$('main h2, .timeline > li, .journey li, #achievements .card, #skills .card').forEach(n => {
    n.classList.add('reveal'); seen.observe(n);
  });
}

export function initForm() {
  const form = $('#form'), status = $('#form-status');
  const fields = [...form.querySelectorAll('input, textarea')];
  const check = f => {
    f.value = f.value.trimStart();
    const ok = f.checkValidity() && f.value.trim().length >= Math.max(f.minLength, 1);
    f.setAttribute('aria-invalid', !ok);
    let msg = f.parentElement.querySelector('.error');
    if (!msg) { msg = document.createElement('span'); msg.className = 'error'; f.after(msg); }
    msg.textContent = ok ? '' : f.type === 'email' ? 'Enter a valid email address.' : `Enter at least ${f.minLength} characters.`;
    return ok;
  };
  fields.forEach(f => f.addEventListener('blur', () => f.value && check(f)));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = fields.filter(f => !check(f));
    if (bad.length) return bad[0].focus();
    status.textContent = 'Sending…';
    try {
      const res = await fetch(config.formEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = 'Message sent.';
    } catch {
      status.textContent = 'Message not sent. Please try again.';
    }
  });
}
