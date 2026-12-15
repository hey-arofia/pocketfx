const NAME = 'tilt';
const TAG = 'fx-' + NAME;
const CSS = `fx-tilt{display:block;perspective:var(--fx-tilt-perspective,800px);transform-style:preserve-3d}
fx-tilt>*{position:relative;overflow:hidden;transform:rotateX(var(--fx-tilt-rx,0deg)) rotateY(var(--fx-tilt-ry,0deg)) scale(var(--fx-tilt-scale,1));transition:transform .5s ease-out;will-change:transform}
fx-tilt.fx-tilt-on>*{transition-duration:.15s}
fx-tilt .fx-tilt-glare{position:absolute;inset:0;pointer-events:none;border-radius:inherit;opacity:0;transition:opacity .3s;background:radial-gradient(circle at var(--fx-tilt-x,50%) var(--fx-tilt-y,50%),var(--fx-tilt-glare-color,rgba(255,255,255,.35)),transparent 60%)}`;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = CSS;
  document.head.appendChild(s);
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const num = (v, d) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};

class FxTilt extends HTMLElement {
  static get observedAttributes() {
    return ['max', 'scale', 'glare'];
  }
  connectedCallback() {
    if (reduced()) return;
    this.child = this.firstElementChild;
    if (!this.child) return;
    this.raf = 0;
    this.mx = 0;
    this.my = 0;
    this.read();
    this.syncGlare();
    this.onEnter = (e) => this.enter(e);
    this.onMove = (e) => this.move(e);
    this.onLeave = (e) => this.leave(e);
    this.frame = this.frame.bind(this);
    this.addEventListener('pointerenter', this.onEnter);
    this.addEventListener('pointermove', this.onMove);
    this.addEventListener('pointerleave', this.onLeave);
  }
  disconnectedCallback() {
    this.removeEventListener('pointerenter', this.onEnter);
    this.removeEventListener('pointermove', this.onMove);
    this.removeEventListener('pointerleave', this.onLeave);
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.classList.remove('fx-tilt-on');
    if (this.glare) this.glare.remove();
    this.glare = null;
    if (this.child) {
      this.child.style.removeProperty('--fx-tilt-rx');
      this.child.style.removeProperty('--fx-tilt-ry');
      this.child.style.removeProperty('--fx-tilt-x');
      this.child.style.removeProperty('--fx-tilt-y');
      this.child.style.removeProperty('--fx-tilt-scale');
    }
    this.child = null;
  }
  attributeChangedCallback() {
    if (!this.child) return;
    this.read();
    this.syncGlare();
  }
  read() {
    this.max = Math.max(0, num(this.getAttribute('max'), 12));
    this.scale = num(this.getAttribute('scale'), 1.03);
  }
  syncGlare() {
    const on = this.hasAttribute('glare');
    if (on && !this.glare) {
      this.glare = document.createElement('div');
      this.glare.className = 'fx-tilt-glare';
      this.glare.setAttribute('aria-hidden', 'true');
      this.child.append(this.glare);
    } else if (!on && this.glare) {
      this.glare.remove();
      this.glare = null;
    }
  }
  enter(e) {
    if (e.pointerType === 'touch' || !this.child) return;
    this.child.style.setProperty('--fx-tilt-scale', this.scale);
    if (this.glare) this.glare.style.opacity = '1';
    this.classList.add('fx-tilt-on');
  }
  move(e) {
    if (e.pointerType === 'touch' || !this.child) return;
    this.mx = e.clientX;
    this.my = e.clientY;
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }
  frame() {
    this.raf = 0;
    if (!this.child) return;
    const r = this.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const px = Math.min(1, Math.max(0, (this.mx - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (this.my - r.top) / r.height));
    const s = this.child.style;
    s.setProperty('--fx-tilt-rx', ((0.5 - py) * 2 * this.max).toFixed(2) + 'deg');
    s.setProperty('--fx-tilt-ry', ((px - 0.5) * 2 * this.max).toFixed(2) + 'deg');
    s.setProperty('--fx-tilt-x', (px * 100).toFixed(1) + '%');
    s.setProperty('--fx-tilt-y', (py * 100).toFixed(1) + '%');
  }
  leave(e) {
    if (e.pointerType === 'touch' || !this.child) return;
    this.classList.remove('fx-tilt-on');
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    const s = this.child.style;
    s.setProperty('--fx-tilt-rx', '0deg');
    s.setProperty('--fx-tilt-ry', '0deg');
    s.setProperty('--fx-tilt-scale', '1');
    if (this.glare) this.glare.style.opacity = '0';
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxTilt);
}
