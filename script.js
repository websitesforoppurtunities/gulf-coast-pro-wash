// 1. Paste your form service URL here (must accept file uploads, e.g. a Formspree form).
const FORM_ENDPOINT = '';
// 2. Add real matched photo pairs to show drag sliders:
// {category:'Driveway', caption:'Driveway cleaning', before:'assets/drive-before.jpg', after:'assets/drive-after.jpg'}
// Categories: Window, House, Driveway, Patio, Glass, Commercial
const PAIRS = [];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const header = $('header'), menu = $('#menu');
const solid = () => header.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', solid); solid();
const toggle = open => { header.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => toggle(!header.classList.contains('open'));
$$('header nav a').forEach(a => a.onclick = () => toggle(false));
$$('[data-s]').forEach(a => a.addEventListener('click', () => $('[name=service]').value = a.dataset.s));
PAIRS.forEach(p => {
  const d = document.createElement('figure'); d.dataset.c = p.category;
  d.innerHTML = `<div class="ba"><img src="${p.after}" alt="After: ${p.caption}"><img src="${p.before}" alt="Before: ${p.caption}" style="clip-path:inset(0 50% 0 0)"><b>Before</b><b>After</b><input type="range" value="50" aria-label="Compare before and after"></div><figcaption>${p.caption}</figcaption>`;
  d.querySelector('input').oninput = e => d.querySelectorAll('img')[1].style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`;
  $('#compare').append(d);
});
$$('.filters button').forEach((b, i) => {
  if (!i) b.className = 'on';
  b.onclick = () => {
    $$('.filters button').forEach(x => x.className = x === b ? 'on' : '');
    const items = $$('#gallery [data-c]');
    items.forEach(el => el.hidden = !!b.dataset.f && el.dataset.c !== b.dataset.f);
    $('#none').hidden = items.some(el => !el.hidden);
  };
});
$$('.grid button').forEach(b => b.onclick = () => {
  const i = b.querySelector('img'); Object.assign($('#box img'), {src: i.src, alt: i.alt}); $('#box').showModal();
});
$('#quote').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, say = t => $('#status').textContent = t;
  if (!FORM_ENDPOINT) return say('Online requests are not switched on yet. Please call (281) 965-2577.');
  say('Sending…');
  try {
    const r = await fetch(FORM_ENDPOINT, {method: 'POST', body: new FormData(f), headers: {Accept: 'application/json'}});
    if (!r.ok) throw 0;
    f.reset(); say('Thank you. Your request was sent.');
  } catch { say('Your request did not send. Try again or call (281) 965-2577.'); }
};
