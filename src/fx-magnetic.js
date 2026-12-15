const NAME = 'magnetic';
const TAG = 'fx-' + NAME;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = TAG + '{display:inline-block}';
  document.head.appendChild(s);
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const num = (v, d) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};
const MAX_SHIFT = 30;

class FxMagnetic extends HTMLElement {
  static get observedAttributes() {
    return ['strength', 'radius'];
  }
  connectedCallback() {
    if (reduced() || !this.firstElementChild) return;
    this.target = this.firstElementChild;
    this.x = 0;
    this.y = 0;
    this.tx = 0;
    this.ty = 0;
    this.raf = 0;
    this.last = 0;
    this.read();
    this.onMove = this.onMove.bind(this);
    this.tick = this.tick.bind(this);
    window.addEventListener('pointermove', this.onMove, { passive: true });
  }
  disconnectedCallback() {
    window.removeEventListener('pointermove', this.onMove);
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.target) this.target.style.transform = '';
  }
  attributeChangedCallback() {
    this.read();
  }
  read() {
    this.strength = num(this.getAttribute('strength'), 0.3);
    this.radius = Math.max(0, num(this.getAttribute('radius'), 80));
  }
  onMove(e) {
    if (e.pointerType !== 'mouse' || !this.target) return;
    const r = this.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const reach = Math.max(r.width, r.height) / 2 + this.radius;
    if (Math.hypot(dx, dy) < reach) {
      this.tx = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, dx * this.strength));
      this.ty = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, dy * this.strength));
    } else {
      this.tx = 0;
      this.ty = 0;
    }
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }
  tick(now) {
    const dt = Math.min(64, Math.max(1, now - this.last));
    this.last = now;
    const k = 1 - Math.pow(0.85, dt / 16.667);
    this.x += (this.tx - this.x) * k;
    this.y += (this.ty - this.y) * k;
    if (this.tx === 0 && this.ty === 0 && Math.abs(this.x) < 0.05 && Math.abs(this.y) < 0.05) {
      this.x = 0;
      this.y = 0;
      this.target.style.transform = '';
      this.raf = 0;
      return;
    }
    this.target.style.transform = 'translate3d(' + this.x.toFixed(2) + 'px,' + this.y.toFixed(2) + 'px,0)';
    this.raf = requestAnimationFrame(this.tick);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxMagnetic);
}
