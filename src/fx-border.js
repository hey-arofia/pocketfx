const NAME = 'border';
const TAG = 'fx-' + NAME;
const CSS = `@property --fx-border-angle{syntax:"<angle>";inherits:false;initial-value:0deg}
fx-border{display:block;border:var(--fx-border-width,2px) solid transparent;border-radius:var(--fx-border-radius,16px);background:linear-gradient(var(--fx-border-bg,#0b0b0f),var(--fx-border-bg,#0b0b0f)) padding-box,conic-gradient(from var(--fx-border-angle,0deg),var(--fx-border-from,#7c3aed),var(--fx-border-to,#06b6d4),var(--fx-border-from,#7c3aed)) border-box;animation:fx-border-spin var(--fx-border-speed,4s) linear infinite}
@keyframes fx-border-spin{to{--fx-border-angle:360deg}}
@media (prefers-reduced-motion:reduce){fx-border{animation:none}}`;

if (typeof document !== 'undefined' && !document.getElementById('pocketfx-' + NAME)) {
  const s = document.createElement('style');
  s.id = 'pocketfx-' + NAME;
  s.textContent = CSS;
  document.head.appendChild(s);
}

class FxBorder extends HTMLElement {}

if (typeof customElements !== 'undefined' && !customElements.get(TAG)) {
  customElements.define(TAG, FxBorder);
}
