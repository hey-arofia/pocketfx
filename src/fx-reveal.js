const NAME = 'reveal';
const TAG = 'fx-' + NAME;
const CSS = `fx-reveal{display:block;--fx-reveal-from:translateY(24px)}
fx-reveal[effect="fade"]{--fx-reveal-from:none}
fx-reveal[effect="fade-left"]{--fx-reveal-from:translateX(-24px)}
fx-reveal[effect="scale"]{--fx-reveal-from:scale(.95)}
fx-reveal[data-fx-ready],fx-reveal[data-fx-ready][data-fx-stagger]>*{transition:opacity var(--fx-reveal-duration,.6s) ease,transform var(--fx-reveal-duration,.6s) cubic-bezier(.2,.7,.2,1)}
fx-reveal[data-fx-ready]:not([data-fx-stagger]):not([data-fx-visible]){opacity:0;transform:var(--fx-reveal-from)}
fx-reveal[data-fx-ready][data-fx-stagger]:not([data-fx-visible])>*{opacity:0;transform:var(--fx-reveal-from)}`;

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

class FxReveal extends HTMLElement {
  connectedCallback() {
    if (reduced()) return;
    const delay = Math.max(0, num(this.getAttribute('delay'), 0));
    const stagger = Math.max(0, num(this.getAttribute('stagger'), 0));
    this.style.setProperty('--fx-reveal-duration', Math.max(0, num(this.getAttribute('duration'), 600)) + 'ms');
    this.repeat = this.hasAttribute('repeat');
    this.kids = [];
    const children = Array.from(this.children);
    if (stagger > 0 && children.length) {
      this.kids = children;
      this.setAttribute('data-fx-stagger', '');
      children.forEach((el, i) => {
        el.style.transitionDelay = (delay + i * stagger) + 'ms';
      });
    } else {
      this.style.transitionDelay = delay + 'ms';
    }
    this.setAttribute('data-fx-ready', '');
    this.io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          if (this.hasAttribute('data-fx-visible')) continue;
          this.setAttribute('data-fx-visible', '');
          this.dispatchEvent(new CustomEvent('fx-reveal-visible', { bubbles: true }));
          if (!this.repeat) {
            this.io.disconnect();
            this.io = null;
          }
        } else if (this.repeat) {
          this.removeAttribute('data-fx-visible');
        }
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    this.io.observe(this);
  }
  disconnectedCallback() {
    if (this.io) {
      this.io.disconnect();
      this.io = null;
    }
    this.removeAttribute('data-fx-ready');
    this.removeAttribute('data-fx-visible');
    this.removeAttribute('data-fx-stagger');
    this.style.transitionDelay = '';
    this.style.removeProperty('--fx-reveal-duration');
    if (this.kids) this.kids.forEach((el) => { el.style.transitionDelay = ''; });
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxReveal);
}
