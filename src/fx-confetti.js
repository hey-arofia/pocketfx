const NAME = 'confetti';
const TAG = 'fx-' + NAME;
const DEFAULT_COLORS = ['#f43f5e', '#facc15', '#22c55e', '#38bdf8'];
const MAX = 400;
const CSS = `fx-confetti{display:inline-block}
.fx-confetti-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483647}`;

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

let canvas = null;
let ctx = null;
let raf = 0;
let last = 0;
let dpr = 1;
let w = 0;
let h = 0;
const parts = [];

function ensureCanvas() {
  const nw = window.innerWidth;
  const nh = window.innerHeight;
  const nd = Math.min(window.devicePixelRatio || 1, 2.5);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'fx-confetti-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
  }
  if (w !== nw || h !== nh || dpr !== nd) {
    w = nw;
    h = nh;
    dpr = nd;
    canvas.width = Math.round(nw * nd);
    canvas.height = Math.round(nh * nd);
    ctx.setTransform(nd, 0, 0, nd, 0, 0);
  }
}

function frame(now) {
  const dt = Math.min(50, now - last || 16.7);
  last = now;
  const k = dt / 16.7;
  const drag = Math.pow(0.98, k);
  ctx.clearRect(0, 0, w, h);
  let n = 0;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    p.vx *= drag;
    p.vy = p.vy * drag + 0.25 * k;
    p.x += p.vx * k;
    p.y += p.vy * k;
    p.rot += p.spin * k;
    p.life -= 0.012 * k;
    if (p.life <= 0 || p.y > h + 20) continue;
    parts[n++] = p;
    ctx.save();
    ctx.globalAlpha = p.life < 1 ? p.life : 1;
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.round) {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, 6.2832);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
    }
    ctx.restore();
  }
  parts.length = n;
  if (!n) {
    raf = 0;
    if (canvas) {
      canvas.remove();
      canvas = null;
      ctx = null;
      w = 0;
      h = 0;
    }
    return;
  }
  raf = requestAnimationFrame(frame);
}

class FxConfetti extends HTMLElement {
  connectedCallback() {
    if (reduced()) return;
    this.onClick = (e) => {
      let x = e.clientX;
      let y = e.clientY;
      if (!x && !y) {
        const r = this.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      this.fire(x, y);
    };
    this.addEventListener('click', this.onClick);
  }
  disconnectedCallback() {
    this.removeEventListener('click', this.onClick);
  }
  /**
   * Fires a burst from x, y in viewport pixels. Defaults to the element center.
   *
   * @param {number} [x] Horizontal position in viewport pixels.
   * @param {number} [y] Vertical position in viewport pixels.
   */
  fire(x, y) {
    if (reduced()) return;
    if (x == null || y == null) {
      const r = this.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    const count = Math.min(MAX - parts.length, Math.max(1, Math.round(num(this.getAttribute('count'), 80))));
    if (count <= 0) return;
    const spread = Math.min(360, Math.max(0, num(this.getAttribute('spread'), 70)));
    let colors = (this.getAttribute('colors') || '').split(',').map((c) => c.trim()).filter(Boolean);
    if (!colors.length) colors = DEFAULT_COLORS;
    ensureCanvas();
    for (let i = 0; i < count; i++) {
      const a = (-90 + (Math.random() - 0.5) * spread) * Math.PI / 180;
      const s = 6 + Math.random() * 8;
      parts.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        size: 6 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 6.2832,
        spin: (Math.random() - 0.5) * 0.4,
        round: Math.random() < 0.35,
        life: 1
      });
    }
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxConfetti);
}
