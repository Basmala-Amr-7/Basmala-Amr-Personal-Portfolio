import { projects, username } from './projects.js';
import { initSocial, initNav, initEffects, initForm } from './interactions.js';

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const grid = document.querySelector('#project-grid');
let filter = 'all';

const link = (text, href, cls) => el('a', { className: `btn ${cls}`, textContent: text, href, target: '_blank', rel: 'noopener' });
const tags = p => el('ul', { className: 'tags' }, ...p.tech.map(t => el('li', { textContent: t })));

// لون الخط اللي فوق كل كارد بالترتيب (العاشر مؤقت)
const colors = ['#b36df7','#e67e22','#dfd3e5','#1362a2','#080709','#14a89d','#2e9e5b','#d3e5e9','#4e5f6f','#d62839'];

function card(p) {
  const shot = el('div', { className: 'shot' }, el('span', { textContent: p.title }));
  const img = el('img', { alt: `Screenshot of ${p.title}`, loading: 'lazy' });
  img.addEventListener('error', () => img.remove());
  img.src = `assets/images/projects/${p.image}.png`;
  shot.append(img);

  const buttons = el('div', { className: 'pair' });
  if (p.repo) buttons.append(link('Code', `https://github.com/${username}/${p.repo}`, 'code'));
  if (p.demo) buttons.append(link('View', p.demo, 'view dark'));

  const node = el('article', { className: 'card project' }, shot,
    el('div', { className: 'body' },
      el('small', { textContent: p.category }), el('h3', { textContent: p.title }),
      el('p', { textContent: p.description }), tags(p), buttons));
  node.style.setProperty('--c', colors[projects.indexOf(p)]);
  return node;
}

function render() {
  const list = projects.filter(p => filter === 'all' || p.tags.includes(filter));
  grid.replaceChildren(...list.map(card));
  document.querySelector('#count').textContent = `Showing ${list.length} projects`;
}

document.querySelector('.filters').addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  filter = button.dataset.filter;
  e.currentTarget.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === button));
  render();
});

initSocial(); initNav(); initEffects(); initForm(); render();

// Keep the text placeholder when an image is missing.
document.querySelectorAll('.oval img, .paper img').forEach(img => {
  img.addEventListener('error', () => img.remove());
  if (img.complete && !img.naturalWidth) img.remove();
});
