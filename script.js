{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('yr').textContent = new Date().getFullYear();

// Hero: example sites that assemble themselves. Edit or add scenes here.
const scenes = [
  { name: 'Corner Bakery', say: 'Warm bread from 7 every morning', cta: 'Order ahead', row: ['Sourdough', 'Croissants', 'Open until 5'], toast: 'Holiday hours updated',
    css: '--b:#fff1dc;--k:#4a2412;--a:#c8431f;--ak:#fff;--p:#f8d9a8',
    art: '<ellipse cx="100" cy="150" rx="88" ry="12" fill="#e5b678"/><path d="M14 112c0-46 38-72 86-72s86 26 86 72c0 26-18 36-86 36s-86-10-86-36Z" fill="#c9792e"/><path d="M14 112c0-46 38-72 86-72 30 0 56 10 71 29-30-8-128-2-141 66-10-5-16-12-16-23Z" fill="#e39a4a"/><g fill="none" stroke="#fbe3b4" stroke-width="9" stroke-linecap="round"><path d="M58 66c12 12 16 26 14 44M96 54c12 14 16 30 14 50M134 60c10 12 14 26 12 44"/></g>' },
  { name: 'Willow Salon', say: 'Hair that still looks good on Thursday', cta: 'Book a chair', row: ['Cuts', 'Colour', 'Open Sundays'], toast: 'New price list is live',
    css: '--b:#3a1230;--k:#ffe9e4;--a:#ff9e8a;--ak:#3a1230;--p:#5a2449',
    art: '<circle cx="100" cy="88" r="72" fill="#ff9e8a"/><path d="M100 28c-40 0-54 32-52 66 1 26-10 40-16 52h136c-6-12-17-26-16-52 2-34-12-66-52-66Z" fill="#1d0718"/><path d="M78 118h44v34H78z" fill="#e9a98c"/><path d="M68 80c0-24 14-36 32-36s32 12 32 36-14 48-32 48-32-24-32-48Z" fill="#f7c3a8"/><path d="M66 84c2-30 26-26 44-40 10 12 24 14 24 40 8-34-8-54-34-54S58 50 66 84Z" fill="#1d0718"/><path d="M40 152c12-16 36-20 60-20s48 4 60 20Z" fill="#fff1dc"/>' },
  { name: 'Northside Roofing', say: 'A dry house before the next storm', cta: 'Get a quote', row: ['Repairs', 'New roofs', 'Free inspection'], toast: 'Backup finished',
    css: '--b:#dcecf5;--k:#102c40;--a:#f2b632;--ak:#102c40;--p:#b9d6e6',
    art: '<path d="M42 84h116v66H42z" fill="#fff"/><path d="M100 84h58v66h-58z" fill="#cfe0ea"/><path d="M100 22 14 90l10 12 76-58 76 58 10-12Z" fill="#a8392a"/><path d="M100 22v22l76 58 10-12Z" fill="#7f2519"/><path d="M134 34h18v32l-18-14z" fill="#102c40"/><path d="M84 108h32v42H84z" fill="#f2b632"/><path d="M54 104h20v20H54zM126 104h20v20h-20z" fill="#102c40"/><path d="M4 150h192" stroke="#102c40" stroke-width="6"/>' }
];
const site = s => `<div class="site"><div class="top" style="--i:0">${s.name}<u><s></s></u></div><div class="say" style="--i:1">${s.say}<em>${s.cta}</em></div><svg viewBox="0 0 200 166" style="--i:2">${s.art}</svg><div class="row" style="--i:3">${s.row.map(r => `<span>${r}</span>`).join('')}</div></div>`;
let n = 0;
const show = () => {
  const s = scenes[n % scenes.length];
  for (const el of [$('screen'), $('mini')]) { el.style.cssText = s.css; el.innerHTML = site(s); }
  $('addr').textContent = s.name.toLowerCase().replace(/ /g, '') + '.example';
  $('toast').textContent = s.toast;
  setTimeout(() => $('toast').classList.add('on'), calm ? 0 : 2000);
};
const next = () => {
  if (document.hidden || scrollY > innerHeight) return;
  $('toast').classList.remove('on');
  for (const el of document.querySelectorAll('.site')) el.classList.add('out');
  setTimeout(() => { n++; show(); }, 450);
};
show();
if (!calm) setInterval(next, 5600);

// Hero: gold lattice follows the pointer, and the screens tilt towards it.
const hero = document.querySelector('.hero');
if (!calm && matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  hero.style.setProperty('--x', x + 'px'); hero.style.setProperty('--y', y + 'px');
  $('tilt').style.setProperty('--ry', (x / r.width - .5) * 16 - 5 + 'deg');
  $('tilt').style.setProperty('--rx', (.5 - y / r.height) * 10 + 'deg');
});

// Headings, service rows and project cards appear once as they enter the screen.
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.up').forEach(el => seen.observe(el));
[...$('list').children].forEach((el, i) => { el.style.setProperty('--n', i); seen.observe(el); });
[...$('more').children].forEach((el, i) => { el.style.setProperty('--n', i % 4); seen.observe(el); });

// Scroll: the steps line fills, and each work card shrinks as the next one covers it.
const cards = [...$('stack').children], steps = $('steps');
cards.forEach((c, i) => c.style.setProperty('--n', i));
let queued = false;
const scroll = () => {
  queued = false;
  $('nav').classList.toggle('on', scrollY > 30);
  const r = steps.getBoundingClientRect();
  const p = calm ? 1 : Math.min(1, Math.max(0, (innerHeight * .88 - r.top) / (innerHeight * .4 + r.height * .5)));
  steps.style.setProperty('--p', p);
  [...steps.children].forEach((li, i) => li.classList.toggle('on', p >= i / 4 + .02));
  if (!calm) cards.forEach((c, i) => {
    const after = cards[i + 1]; if (!after) return;
    const a = c.getBoundingClientRect(), b = after.getBoundingClientRect();
    c.style.setProperty('--s', Math.min(1, Math.max(0, 1 - (b.top - a.top) / c.offsetHeight)));
  });
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(scroll); } }, { passive: true });
addEventListener('resize', scroll);
scroll();

// Contact: opens the visitor's email app with the message filled in. Nothing is stored.
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const need = new FormData(e.target).get('need') || document.querySelector('[name=need]:checked').value;
  location.href = `mailto:tahershabbiri@gmail.com?subject=${encodeURIComponent('Enquiry about ' + need)}&body=${encodeURIComponent($('msg').value + '\n\n' + $('who').value)}`;
  $('said').textContent = 'If your email app did not open, write to tahershabbiri@gmail.com.';
});
}
