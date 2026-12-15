const NAME = 'spotlight';
const TAG = 'fx-' + NAME;
const CSS = `fx-spotlight{position:relative;display:block;overflow:hidden}
fx-spotlight::before{content:'';position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle var(--fx-spotlight-size,300px) at var(--fx-spotlight-x,50%) var(--fx-spotlight-y,50%),var(--fx-spotlight-color,rgba(255,255,255,.12)),transparent 70%)}
fx-spotlight:hover::before{opacity:1}
@media (prefers-reduced-motion:reduce){fx-spotlight::before{transition:none}}`;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = CSS;
  document.head.appendChild(s);
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

class FxSpotlight extends HTMLElement {
  static get observedAttributes() {
    return ['size'];
  }
  connectedCallback() {
    this.read();
    if (reduced()) return;
    this.onMove = (e) => {
      const r = this.getBoundingClientRect();
      this.style.setProperty('--fx-spotlight-x', (e.clientX - r.left).toFixed(1) + 'px');
      this.style.setProperty('--fx-spotlight-y', (e.clientY - r.top).toFixed(1) + 'px');
    };
    this.addEventListener('pointermove', this.onMove, { passive: true });
  }
  disconnectedCallback() {
    this.removeEventListener('pointermove', this.onMove);
  }
  attributeChangedCallback() {
    this.read();
  }
  read() {
    const n = parseFloat(this.getAttribute('size'));
    if (Number.isFinite(n)) this.style.setProperty('--fx-spotlight-size', n + 'px');
    else this.style.removeProperty('--fx-spotlight-size');
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxSpotlight);
}
