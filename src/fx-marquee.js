const NAME = 'marquee';
const TAG = 'fx-' + NAME;
const CSS = `fx-marquee{display:block;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.fx-marquee-track{display:flex;gap:var(--fx-marquee-gap,2rem);width:max-content;animation:fx-marquee var(--fx-marquee-duration,20s) linear infinite}
.fx-marquee-group{display:flex;flex:none;gap:var(--fx-marquee-gap,2rem)}
fx-marquee[direction="right"] .fx-marquee-track{animation-direction:reverse}
fx-marquee[pause-on-hover]:hover .fx-marquee-track{animation-play-state:paused}
@keyframes fx-marquee{to{transform:translateX(calc(-1 * var(--fx-marquee-shift,0px)))}}
@media (prefers-reduced-motion:reduce){fx-marquee{overflow-x:auto;-webkit-mask-image:none;mask-image:none}fx-marquee .fx-marquee-track{animation:none}}`;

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

class FxMarquee extends HTMLElement {
  static get observedAttributes() {
    return ['speed', 'gap'];
  }
  connectedCallback() {
    this.read();
    this.raf = 0;
    const nodes = Array.from(this.childNodes).filter((n) => n.nodeType === 1 || (n.nodeType === 3 && n.textContent.trim()));
    this.track = document.createElement('div');
    this.track.className = 'fx-marquee-track';
    this.base = document.createElement('div');
    this.base.className = 'fx-marquee-group';
    this.base.append(...nodes);
    this.track.append(this.base);
    this.append(this.track);
    if (reduced()) return;
    if (typeof ResizeObserver === 'undefined') {
      this.layout();
      return;
    }
    this.schedule = this.schedule.bind(this);
    this.ro = new ResizeObserver(this.schedule);
    this.ro.observe(this);
    this.ro.observe(this.base);
    this.layout();
  }
  disconnectedCallback() {
    if (this.ro) {
      this.ro.disconnect();
      this.ro = null;
    }
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.track) {
      this.append(...this.base.childNodes);
      this.track.remove();
      this.track = null;
      this.base = null;
    }
    this.style.removeProperty('--fx-marquee-shift');
    this.style.removeProperty('--fx-marquee-duration');
  }
  attributeChangedCallback() {
    this.read();
    if (this.isConnected && this.track && !reduced()) this.schedule();
  }
  read() {
    this.speed = Math.max(1, num(this.getAttribute('speed'), 50));
    const gap = parseFloat(this.getAttribute('gap'));
    if (Number.isFinite(gap)) this.style.setProperty('--fx-marquee-gap', Math.max(0, gap) + 'px');
    else this.style.removeProperty('--fx-marquee-gap');
  }
  schedule() {
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.layout();
    });
  }
  layout() {
    if (!this.track || reduced()) return;
    const groups = this.track.children;
    for (let i = groups.length - 1; i > 0; i--) groups[i].remove();
    const copy = this.base.getBoundingClientRect().width;
    const host = this.clientWidth;
    if (!copy || !host) return;
    const gap = parseFloat(getComputedStyle(this.track).columnGap) || 0;
    const total = Math.max(2, Math.ceil((2 * host + gap) / (copy + gap)) + 1);
    for (let i = 1; i < total; i++) {
      const c = this.base.cloneNode(true);
      c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      c.setAttribute('aria-hidden', 'true');
      c.inert = true;
      this.track.append(c);
    }
    const shift = copy + gap;
    this.style.setProperty('--fx-marquee-shift', shift + 'px');
    this.style.setProperty('--fx-marquee-duration', (shift / this.speed).toFixed(3) + 's');
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxMarquee);
}
