const NAME = 'shimmer';
const TAG = 'fx-' + NAME;
const CSS = `fx-shimmer{display:block}
.fx-shimmer-bar{display:block;width:100%;height:var(--fx-shimmer-line-height,1em);margin:.5em 0;border-radius:6px;background:linear-gradient(90deg,var(--fx-shimmer-base,#e5e7eb) 25%,var(--fx-shimmer-highlight,#f3f4f6) 50%,var(--fx-shimmer-base,#e5e7eb) 75%);background-size:200% 100%;animation:fx-shimmer 1.4s linear infinite}
.fx-shimmer-circle{width:var(--fx-shimmer-size,40px);height:var(--fx-shimmer-size,40px);border-radius:50%;margin:0}
.fx-shimmer-rect{width:var(--fx-shimmer-width,100%);height:var(--fx-shimmer-height,120px);margin:0;border-radius:var(--fx-shimmer-radius,8px)}
@keyframes fx-shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
@media (prefers-color-scheme:dark){.fx-shimmer-bar{background:linear-gradient(90deg,var(--fx-shimmer-base,#272b36) 25%,var(--fx-shimmer-highlight,#3a4050) 50%,var(--fx-shimmer-base,#272b36) 75%)}}
@media (prefers-reduced-motion:reduce){.fx-shimmer-bar{animation:none;background:var(--fx-shimmer-base,#e5e7eb)}}
@media (prefers-color-scheme:dark) and (prefers-reduced-motion:reduce){.fx-shimmer-bar{background:var(--fx-shimmer-base,#272b36)}}`;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = CSS;
  document.head.appendChild(s);
}

const num = (v, d) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};

class FxShimmer extends HTMLElement {
  static get observedAttributes() {
    return ['variant', 'lines'];
  }
  connectedCallback() {
    this.setAttribute('role', 'status');
    this.setAttribute('aria-busy', 'true');
    if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', 'Loading');
    this.build();
  }
  attributeChangedCallback() {
    if (this.isConnected) this.build();
  }
  build() {
    const variant = this.getAttribute('variant') || 'text';
    const bars = [];
    if (variant === 'text') {
      const lines = Math.min(20, Math.max(1, Math.round(num(this.getAttribute('lines'), 3))));
      for (let i = 0; i < lines; i++) {
        const b = document.createElement('span');
        b.className = 'fx-shimmer-bar';
        if (i === lines - 1 && lines > 1) b.style.width = '60%';
        bars.push(b);
      }
    } else {
      const b = document.createElement('span');
      b.className = 'fx-shimmer-bar ' + (variant === 'circle' ? 'fx-shimmer-circle' : 'fx-shimmer-rect');
      bars.push(b);
    }
    this.replaceChildren(...bars);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxShimmer);
}
