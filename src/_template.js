const NAME = 'example';
const TAG = 'fx-' + NAME;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = TAG + '{display:inline-block}';
  document.head.appendChild(s);
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

class FxExample extends HTMLElement {
  connectedCallback() {
    if (reduced()) return;
  }
  disconnectedCallback() {
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxExample);
}
