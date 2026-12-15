const NAME = 'scramble';
const TAG = 'fx-' + NAME;
const DEFAULT_CHARS = '!<>-_\\/[]{}=+*^?#';
const CSS = `fx-scramble{display:inline-block;font-variant-numeric:tabular-nums}
.fx-scramble-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0}
.fx-scramble-live{white-space:pre-wrap}`;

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

class FxScramble extends HTMLElement {
  connectedCallback() {
    if (reduced()) return;
    this.original = this.textContent;
    const sr = document.createElement('span');
    sr.className = 'fx-scramble-sr';
    sr.textContent = this.original;
    const live = document.createElement('span');
    live.className = 'fx-scramble-live';
    live.setAttribute('aria-hidden', 'true');
    live.textContent = this.original;
    this.replaceChildren(sr, live);
    this.live = live;
    this.raf = 0;
    this.tick = this.tick.bind(this);
    this.trigger = this.getAttribute('trigger') || 'view';
    if (this.trigger === 'load') {
      this.play();
    } else if (this.trigger === 'hover') {
      this.onEnter = () => this.play();
      this.addEventListener('pointerenter', this.onEnter);
    } else {
      this.io = new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        this.io.disconnect();
        this.io = null;
        this.play();
      }, { threshold: 0.5 });
      this.io.observe(this);
    }
  }
  disconnectedCallback() {
    if (this.trigger === 'hover' && this.onEnter) this.removeEventListener('pointerenter', this.onEnter);
    if (this.io) {
      this.io.disconnect();
      this.io = null;
    }
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.live = null;
    if (this.original != null) this.textContent = this.original;
  }
  /**
   * Restarts the scramble animation from the beginning.
   */
  play() {
    if (reduced() || !this.live) return;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.chars = this.getAttribute('chars') || DEFAULT_CHARS;
    this.duration = Math.max(0, num(this.getAttribute('duration'), 800));
    this.start = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }
  tick(now) {
    const text = this.original;
    const len = text.length;
    const t = this.duration <= 0 ? 1 : Math.min(1, (now - this.start) / this.duration);
    if (t >= 1) {
      this.live.textContent = text;
      this.raf = 0;
      return;
    }
    const revealed = Math.floor(t * len);
    const chars = this.chars;
    let out = '';
    for (let i = 0; i < len; i++) {
      const c = text[i];
      out += i < revealed || c === ' ' || c === '\n' || c === '\t' ? c : chars[Math.floor(Math.random() * chars.length)];
    }
    this.live.textContent = out;
    this.raf = requestAnimationFrame(this.tick);
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxScramble);
}
