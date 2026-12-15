import './assets/pocketfx.min.js';

const EFFECTS = [
  {
    tag: 'fx-tilt',
    title: '3D tilt',
    description: 'A card that tilts toward your cursor, with a soft glare on the surface.',
    html: '<div class="demo-card"><strong>Hover me</strong><small>Move the cursor across the card</small></div>',
    attrs: [
      { name: 'max', type: 'range', min: 0, max: 30, step: 1, default: 12, unit: '°' },
      { name: 'scale', type: 'range', min: 1, max: 1.15, step: 0.01, default: 1.03 },
      { name: 'glare', type: 'toggle', default: true }
    ]
  },
  {
    tag: 'fx-magnetic',
    title: 'Magnetic',
    description: 'A button that leans toward your cursor and springs back when you leave.',
    html: '<button class="demo-btn" type="button">Get started</button>',
    attrs: [
      { name: 'strength', type: 'range', min: 0, max: 1, step: 0.05, default: 0.3 },
      { name: 'radius', type: 'range', min: 0, max: 200, step: 5, default: 80, unit: 'px' }
    ]
  },
  {
    tag: 'fx-spotlight',
    title: 'Spotlight',
    description: 'A soft light that follows your cursor across a card and fades out when you leave.',
    html: '<div class="demo-card"><strong>Spotlight</strong><small>The light follows your cursor</small></div>',
    attrs: [
      { name: 'size', type: 'range', min: 80, max: 600, step: 10, default: 300, unit: 'px' }
    ]
  },
  {
    tag: 'fx-confetti',
    title: 'Confetti',
    description: 'Click the button and a burst of confetti shoots from the click point.',
    html: '<button class="demo-btn" type="button">Celebrate</button>',
    attrs: [
      { name: 'count', type: 'range', min: 20, max: 200, step: 10, default: 80 },
      { name: 'spread', type: 'range', min: 20, max: 160, step: 10, default: 70, unit: '°' },
      { name: 'colors', type: 'text', default: '#f43f5e,#facc15,#22c55e,#38bdf8' }
    ]
  },
  {
    tag: 'fx-border',
    title: 'Glow border',
    description: 'A thin border of colored light that travels around a card. Pure CSS.',
    html: '<div class="demo-card"><strong>Glow border</strong><small>Conic gradient, no extra markup</small></div>',
    attrs: [
      { name: '--fx-border-from', type: 'color', default: '#7c3aed' },
      { name: '--fx-border-to', type: 'color', default: '#06b6d4' },
      { name: '--fx-border-speed', type: 'range', min: 1, max: 12, step: 0.5, default: 4, unit: 's' }
    ]
  },
  {
    tag: 'fx-scramble',
    title: 'Scramble',
    description: 'Text decrypts from random symbols into the real words, left to right.',
    html: 'Zero dependencies',
    rebuild: ['trigger'],
    attrs: [
      { name: 'trigger', type: 'select', options: ['view', 'load', 'hover'], default: 'view' },
      { name: 'duration', type: 'range', min: 200, max: 3000, step: 100, default: 800, unit: 'ms' }
    ]
  },
  {
    tag: 'fx-counter',
    title: 'Counter',
    description: 'Numbers count up from zero, or down, the first time they scroll into view.',
    html: '$12,500+',
    attrs: [
      { name: 'to', type: 'range', min: 100, max: 50000, step: 100, default: 12500 },
      { name: 'from', type: 'range', min: 0, max: 5000, step: 100, default: 0 },
      { name: 'duration', type: 'range', min: 400, max: 4000, step: 100, default: 1600, unit: 'ms' },
      { name: 'decimals', type: 'range', min: 0, max: 2, step: 1, default: 0 },
      { name: 'prefix', type: 'text', default: '$' },
      { name: 'suffix', type: 'text', default: '+' }
    ]
  },
  {
    tag: 'fx-reveal',
    title: 'Reveal',
    description: 'Content fades and slides in on scroll, with an optional stagger for children.',
    html: '<div class="demo-tile">Zero dependencies</div><div class="demo-tile">Light DOM friendly</div><div class="demo-tile">Reduced motion aware</div>',
    rebuild: ['effect', 'delay', 'duration', 'stagger', 'repeat'],
    attrs: [
      { name: 'effect', type: 'select', options: ['fade-up', 'fade', 'fade-left', 'scale'], default: 'fade-up' },
      { name: 'delay', type: 'range', min: 0, max: 600, step: 50, default: 0, unit: 'ms' },
      { name: 'duration', type: 'range', min: 200, max: 2000, step: 100, default: 600, unit: 'ms' },
      { name: 'stagger', type: 'range', min: 0, max: 300, step: 10, default: 80, unit: 'ms' },
      { name: 'repeat', type: 'toggle', default: false }
    ]
  },
  {
    tag: 'fx-marquee',
    title: 'Marquee',
    description: 'An endless, seamless ticker for logos or text. Hover to pause.',
    html: '<span class="logo">React</span><span class="logo">Vue</span><span class="logo">Svelte</span><span class="logo">Solid</span><span class="logo">Astro</span><span class="logo">Qwik</span>',
    attrs: [
      { name: 'speed', type: 'range', min: 10, max: 200, step: 10, default: 50, unit: 'px/s' },
      { name: 'direction', type: 'select', options: ['left', 'right'], default: 'left' },
      { name: 'gap', type: 'range', min: 0, max: 80, step: 4, default: 32, unit: 'px' },
      { name: 'pause-on-hover', type: 'toggle', default: true }
    ]
  },
  {
    tag: 'fx-shimmer',
    title: 'Shimmer',
    description: 'Skeleton placeholders with a soft highlight sweep for loading states.',
    html: '',
    attrs: [
      { name: 'variant', type: 'select', options: ['text', 'circle', 'rect'], default: 'text' },
      { name: 'lines', type: 'range', min: 1, max: 8, step: 1, default: 3 }
    ]
  }
];

const grid = document.getElementById('grid');
const panel = document.getElementById('panel');
const panelTitle = document.getElementById('panel-title');
const panelTag = document.getElementById('panel-tag');
const panelDesc = document.getElementById('panel-desc');
const panelControls = document.getElementById('panel-controls');
const panelCode = document.getElementById('panel-code');
const panelCopy = document.getElementById('panel-copy');
const panelClose = document.getElementById('panel-close');
const themeBtn = document.getElementById('theme');
const installBtn = document.getElementById('copy-install');
const installCode = document.getElementById('install-code');
const root = document.documentElement;

let active = null;
let lastFocus = null;

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function snippetFor(effect) {
  const attrs = [];
  const css = [];
  for (const a of effect.attrs) {
    const v = effect.values[a.name];
    if (a.name.startsWith('--')) {
      css.push(a.name + ':' + esc(v) + (a.unit || ''));
    } else if (a.type === 'toggle') {
      if (v) attrs.push(a.name);
    } else {
      attrs.push(a.name + '="' + esc(v) + '"');
    }
  }
  let open = '<' + effect.tag;
  if (attrs.length) open += ' ' + attrs.join(' ');
  if (css.length) open += ' style="' + css.join(';') + '"';
  open += '>';
  return open + effect.html + '</' + effect.tag + '>';
}

function makeElement(effect) {
  const tpl = document.createElement('template');
  tpl.innerHTML = snippetFor(effect);
  return tpl.content.firstElementChild;
}

function applyValue(effect, attr) {
  const el = effect.el;
  const val = effect.values[attr.name];
  if (attr.name.startsWith('--')) {
    el.style.setProperty(attr.name, val + (attr.unit || ''));
  } else if (attr.type === 'toggle') {
    if (val) el.setAttribute(attr.name, '');
    else el.removeAttribute(attr.name);
  } else {
    el.setAttribute(attr.name, val);
  }
}

function updateSnippet(effect) {
  const text = snippetFor(effect);
  effect.snippetEl.textContent = text;
  if (active === effect) panelCode.textContent = text;
}

function refresh(effect, name) {
  if (effect.rebuild && effect.rebuild.includes(name)) {
    const el = makeElement(effect);
    effect.el.replaceWith(el);
    effect.el = el;
  } else {
    for (const a of effect.attrs) applyValue(effect, a);
  }
  updateSnippet(effect);
}

async function copyText(text, btn, label) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    try {
      ok = document.execCommand('copy');
    } catch (e2) {
      ok = false;
    }
    ta.remove();
  }
  btn.textContent = ok ? 'Copied!' : 'Copy failed';
  btn.classList.toggle('copied', ok);
  clearTimeout(btn._timer);
  btn._timer = setTimeout(() => {
    btn.textContent = label;
    btn.classList.remove('copied');
  }, 1400);
}

function buildControl(effect, attr) {
  const wrap = document.createElement('label');
  wrap.className = 'control';
  const name = document.createElement('span');
  name.className = 'control-name';
  const nameText = document.createElement('span');
  nameText.textContent = attr.name;
  name.append(nameText);
  wrap.append(name);

  if (attr.type === 'range') {
    const out = document.createElement('output');
    const show = () => {
      out.textContent = effect.values[attr.name] + (attr.unit || '');
    };
    const input = document.createElement('input');
    input.type = 'range';
    input.min = attr.min;
    input.max = attr.max;
    input.step = attr.step;
    input.value = effect.values[attr.name];
    name.append(out);
    show();
    input.addEventListener('input', () => {
      effect.values[attr.name] = input.value;
      show();
      refresh(effect, attr.name);
    });
    wrap.append(input);
  } else if (attr.type === 'toggle') {
    wrap.className = 'control control-toggle';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!effect.values[attr.name];
    input.addEventListener('change', () => {
      effect.values[attr.name] = input.checked;
      refresh(effect, attr.name);
    });
    wrap.append(input);
  } else if (attr.type === 'select') {
    const select = document.createElement('select');
    for (const opt of attr.options) {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      select.append(o);
    }
    select.value = effect.values[attr.name];
    select.addEventListener('change', () => {
      effect.values[attr.name] = select.value;
      refresh(effect, attr.name);
    });
    wrap.append(select);
  } else if (attr.type === 'color') {
    const out = document.createElement('output');
    const input = document.createElement('input');
    input.type = 'color';
    input.value = effect.values[attr.name];
    out.textContent = input.value;
    name.append(out);
    input.addEventListener('input', () => {
      effect.values[attr.name] = input.value;
      out.textContent = input.value;
      refresh(effect, attr.name);
    });
    wrap.append(input);
  } else {
    const input = document.createElement('input');
    input.type = 'text';
    input.spellcheck = false;
    input.autocomplete = 'off';
    input.value = effect.values[attr.name];
    input.addEventListener('input', () => {
      effect.values[attr.name] = input.value;
      refresh(effect, attr.name);
    });
    wrap.append(input);
  }
  return wrap;
}

function openPanel(effect) {
  if (active === effect) return;
  if (!active) lastFocus = document.activeElement;
  if (active) active.card.classList.remove('active');
  active = effect;
  effect.card.classList.add('active');
  panelTitle.textContent = effect.title;
  panelTag.textContent = effect.tag;
  panelDesc.textContent = effect.description;
  panelControls.replaceChildren(...effect.attrs.map((a) => buildControl(effect, a)));
  updateSnippet(effect);
  panel.classList.add('open');
  panel.inert = false;
  panelClose.focus();
}

function closePanel() {
  if (!active) return;
  active.card.classList.remove('active');
  active = null;
  panel.classList.remove('open');
  panel.inert = true;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function renderCards() {
  for (const effect of EFFECTS) {
    effect.values = {};
    for (const a of effect.attrs) effect.values[a.name] = a.default;
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.tag = effect.tag;
    card.innerHTML = '<div class="demo"></div>' +
      '<div class="card-body">' +
      '<div class="card-head"><h3>' + effect.title + '</h3><code>' + effect.tag + '</code></div>' +
      '<p>' + effect.description + '</p>' +
      '<code class="card-snippet"></code>' +
      '<div class="card-actions">' +
      '<button class="btn btn-small" type="button" data-action="tune">Tune</button>' +
      '<button class="btn btn-small btn-ghost" type="button" data-action="copy">Copy snippet</button>' +
      '</div></div>';
    effect.card = card;
    effect.snippetEl = card.querySelector('.card-snippet');
    effect.copyBtn = card.querySelector('[data-action="copy"]');
    card.querySelector('[data-action="tune"]').addEventListener('click', () => openPanel(effect));
    effect.copyBtn.addEventListener('click', () => copyText(snippetFor(effect), effect.copyBtn, 'Copy snippet'));
    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a, input, select, textarea, label')) return;
      openPanel(effect);
    });
    effect.el = makeElement(effect);
    card.querySelector('.demo').append(effect.el);
    grid.append(card);
    updateSnippet(effect);
  }
}

themeBtn.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try {
    localStorage.setItem('pocketfx-theme', next);
  } catch (e) {}
});

installBtn.addEventListener('click', () => copyText(installCode.textContent, installBtn, 'Copy'));
panelCopy.addEventListener('click', () => {
  if (active) copyText(snippetFor(active), panelCopy, 'Copy');
});
panelClose.addEventListener('click', closePanel);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePanel();
});

renderCards();
