const NAME = 'counter';
const TAG = 'fx-' + NAME;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = TAG + '{display:inline-block;font-variant-numeric:tabular-nums}';
  document.head.appendChild(s);
}

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const num = (v, d) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : d;
};

class FxCounter extends HTMLElement {
  static get observedAttributes() {
    return ['to', 'from', 'duration', 'decimals', 'prefix', 'suffix', 'locale'];
  }
  connectedCallback() {
    this.v = document.createElement('span');
    this.v.setAttribute('aria-hidden', 'true');
    this.replaceChildren(this.v);
    this.played = false;
    this.raf = 0;
    this.read();
    this.showFinal();
    if (reduced() || !this.ok) return;
    this.io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return;
      this.stop();
      this.played = true;
      this.run();
    }, { threshold: 0.4 });
    this.io.observe(this);
  }
  disconnectedCallback() {
    this.stop();
  }
  attributeChangedCallback() {
    if (!this.isConnected || !this.v) return;
    this.read();
    this.showFinal();
    if (this.played && this.ok && !reduced()) this.run();
  }
  stop() {
    if (this.io) {
      this.io.disconnect();
      this.io = null;
    }
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  read() {
    this.to = num(this.getAttribute('to'), NaN);
    this.ok = Number.isFinite(this.to);
    this.from = num(this.getAttribute('from'), 0);
    this.duration = Math.max(0, num(this.getAttribute('duration'), 1600));
    this.decimals = Math.min(20, Math.max(0, Math.round(num(this.getAttribute('decimals'), 0))));
    this.pre = this.getAttribute('prefix') || '';
    this.suf = this.getAttribute('suffix') || '';
    const opts = { minimumFractionDigits: this.decimals, maximumFractionDigits: this.decimals };
    try {
      this.nf = new Intl.NumberFormat(this.getAttribute('locale') || undefined, opts);
    } catch {
      this.nf = new Intl.NumberFormat(undefined, opts);
    }
  }
  text(v) {
    return this.pre + this.nf.format(v) + this.suf;
  }
  showFinal() {
    if (!this.ok) return;
    const final = this.text(this.to);
    this.v.textContent = final;
    this.setAttribute('aria-label', final);
  }
  run() {
    if (!this.ok) return;
    if (this.raf) cancelAnimationFrame(this.raf);
    const start = performance.now();
    const dur = Math.max(1, this.duration);
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const value = t >= 1 ? this.to : this.from + (this.to - this.from) * (1 - Math.pow(2, -10 * t));
      this.v.textContent = this.text(value);
      this.raf = t < 1 ? requestAnimationFrame(step) : 0;
    };
    this.raf = requestAnimationFrame(step);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxCounter);
}
