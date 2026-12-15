# pocketfx

**Pocket-sized UI effects for the web.** Ten tiny web components. Zero dependencies, framework-agnostic, reduced-motion friendly. Drop in a script tag and go.

[![npm version](https://img.shields.io/npm/v/@hey-arofia/pocketfx?color=8b5cf6)](https://www.npmjs.com/package/@hey-arofia/pocketfx)
[![effect size](https://img.shields.io/badge/effect%20size-under%201.5%20KB%20gzipped-22d3ee)](#size-budget)
[![license](https://img.shields.io/badge/license-MIT-8b5cf6)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/hey-arofia/pocketfx?style=social)](https://github.com/hey-arofia/pocketfx)

![pocketfx playground](docs/assets/og.png)

**[Open the live playground](https://hey-arofia.github.io/pocketfx/)** to try every effect, tune its attributes with sliders, and copy the snippet.

If pocketfx is useful to you, please consider [starring the repository](https://github.com/hey-arofia/pocketfx). It helps other people find the project, and it costs nothing.

## Quick start

### Script tag (CDN)

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@hey-arofia/pocketfx/dist/pocketfx.min.js"></script>

<fx-magnetic strength="0.35" radius="90">
  <button>Get started</button>
</fx-magnetic>
```

### npm

```bash
npm i @hey-arofia/pocketfx
```

```js
import '@hey-arofia/pocketfx';
```

From GitHub Packages, add `@hey-arofia:registry=https://npm.pkg.github.com` to your `.npmrc` and authenticate with a GitHub token that has `read:packages`.

### One file only

Each effect lives in one self-contained file. Copy `src/fx-tilt.js` into your project, or load it straight from a CDN:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@hey-arofia/pocketfx/src/fx-tilt.js"></script>

<fx-tilt max="12" scale="1.03" glare>
  <div class="card">Hover me</div>
</fx-tilt>
```

All effects are light DOM custom elements. They work in plain HTML, React, Vue, Svelte, Astro, or anything that outputs HTML.

## Effects

Ten effects, one file each. Every attribute is optional. With no JavaScript, the wrapped content stays visible and usable.

### Pointer

#### `<fx-magnetic>`

A button or block that leans toward your cursor and springs back when you leave.

| Attribute | Default | Description |
| --- | --- | --- |
| `strength` | `0.3` | Fraction of the cursor offset applied as movement. Movement is capped at 30 px. |
| `radius` | `80` | Extra pixels around the element where the magnet is active. |

Mouse only. Touch pointers are ignored.

#### `<fx-tilt>`

A card that rotates in 3D toward the cursor, with an optional glare that follows the pointer.

| Attribute | Default | Description |
| --- | --- | --- |
| `max` | `12` | Maximum rotation in degrees. |
| `scale` | `1.03` | Zoom while hovered. |
| `glare` | off | Boolean. Adds a soft highlight that follows the cursor. |

CSS variables: `--fx-tilt-perspective` (`800px`), `--fx-tilt-glare-color` (`rgba(255,255,255,.35)`), `--fx-tilt-rx`, `--fx-tilt-ry`, `--fx-tilt-x`, `--fx-tilt-y`, `--fx-tilt-scale`.

#### `<fx-spotlight>`

A soft circular glow that follows your cursor and fades out when you leave.

| Attribute | Default | Description |
| --- | --- | --- |
| `size` | `300` | Radius of the glow in pixels. |

CSS variables: `--fx-spotlight-color` (`rgba(255,255,255,.12)`), `--fx-spotlight-size`, `--fx-spotlight-x`, `--fx-spotlight-y`.

### Text and numbers

#### `<fx-scramble>`

Text decrypts from random symbols into the real words, left to right.

| Attribute | Default | Description |
| --- | --- | --- |
| `trigger` | `view` | `view`, `load`, or `hover`. |
| `duration` | `800` | Animation length in milliseconds. |
| `chars` | `!<>-_\/[]{}=+*^?#` | Characters used for the scrambled state. |

Method: `el.play()` restarts the animation. Screen readers always get the real text.

#### `<fx-counter>`

A number that counts up or down the first time it scrolls into view.

| Attribute | Default | Description |
| --- | --- | --- |
| `to` | none | Target value. Required. |
| `from` | `0` | Start value. Set it higher than `to` to count down. |
| `duration` | `1600` | Animation length in milliseconds. |
| `decimals` | `0` | Number of fraction digits. |
| `prefix` | none | Text before the number, for example `$`. |
| `suffix` | none | Text after the number, for example `+`. |
| `locale` | browser locale | BCP 47 locale for number formatting. |

Put the final value inside the tag so it shows without JavaScript:

```html
<fx-counter to="12500" prefix="$" suffix="+">$12,500+</fx-counter>
```

### Scroll

#### `<fx-reveal>`

Fades and slides content in the first time it enters the viewport. Direct children can appear one after another.

| Attribute | Default | Description |
| --- | --- | --- |
| `effect` | `fade-up` | `fade`, `fade-up`, `fade-left`, or `scale`. |
| `delay` | `0` | Delay in milliseconds before the reveal starts. |
| `duration` | `600` | Transition length in milliseconds. |
| `stagger` | `0` | Milliseconds between each direct child. `0` animates the wrapper. |
| `repeat` | off | Boolean. Replays every time the element re-enters the viewport. |

Event: `fx-reveal-visible` bubbles from the element each time it is revealed. CSS variable: `--fx-reveal-from` sets the starting transform.

#### `<fx-marquee>`

An endless, seamless ticker for logos or text. Hovering pauses it.

| Attribute | Default | Description |
| --- | --- | --- |
| `speed` | `50` | Scroll speed in pixels per second. |
| `direction` | `left` | `left` or `right`. |
| `gap` | `2rem` | Space between items. A number is read as pixels. |
| `pause-on-hover` | off | Boolean. Pauses while hovered. |

CSS variables: `--fx-marquee-gap`, `--fx-marquee-shift`, `--fx-marquee-duration` (`shift` and `duration` are set by the script).

### CSS-led

#### `<fx-border>`

A thin border of colored light that travels around a card.

| Attribute | Default | Description |
| --- | --- | --- |
| none | | Style it with the CSS variables below. |

CSS variables: `--fx-border-from` (`#7c3aed`), `--fx-border-to` (`#06b6d4`), `--fx-border-bg` (`#0b0b0f`), `--fx-border-width` (`2px`), `--fx-border-radius` (`16px`), `--fx-border-speed` (`4s`).

> `--fx-border-bg` must match the background behind the card. The border illusion uses an opaque inner fill, so set it to your page or card color.

```html
<fx-border style="--fx-border-from:#f472b6;--fx-border-to:#facc15;--fx-border-bg:#101018">
  <div class="card">...</div>
</fx-border>
```

#### `<fx-shimmer>`

Skeleton loading placeholders with a soft highlight sweep.

| Attribute | Default | Description |
| --- | --- | --- |
| `variant` | `text` | `text`, `circle`, or `rect`. |
| `lines` | `3` | Number of text bars. The last bar is 60% wide. |

CSS variables: `--fx-shimmer-base` (`#e5e7eb`, `#272b36` in dark mode), `--fx-shimmer-highlight` (`#f3f4f6`, `#3a4050` in dark mode), `--fx-shimmer-line-height`, `--fx-shimmer-size`, `--fx-shimmer-width`, `--fx-shimmer-height`, `--fx-shimmer-radius`.

### Canvas

#### `<fx-confetti>`

Clicking the wrapped button fires a burst of confetti from the click point. Keyboard activation fires it from the center of the element.

| Attribute | Default | Description |
| --- | --- | --- |
| `count` | `80` | Pieces per burst. Capped at 400 live pieces in total. |
| `spread` | `70` | Cone width in degrees. |
| `colors` | `#f43f5e,#facc15,#22c55e,#38bdf8` | Comma-separated CSS colors. |

Method: `el.fire(x, y)` fires from code. Without coordinates it fires from the center of the element. The shared canvas is removed when the last piece fades.

## Theming with CSS variables

Every visual value is a CSS variable with the `--fx-<effect>-<property>` prefix. You can theme an effect with plain CSS, without touching attributes or JavaScript:

```css
fx-tilt {
  --fx-tilt-glare-color: rgba(103, 232, 249, .45);
  --fx-tilt-perspective: 1000px;
}

fx-border {
  --fx-border-from: #f472b6;
  --fx-border-to: #facc15;
  --fx-border-bg: #101018;
  --fx-border-speed: 2s;
}

fx-spotlight {
  --fx-spotlight-color: rgba(139, 92, 246, .35);
}
```

Variables cascade, so you can set them on a parent, on the element itself, or inline with `style`.

## Accessibility promise

- **Reduced motion.** Every effect checks `prefers-reduced-motion: reduce` and shows a static, fully usable version. No animation, no listeners, no observers.
- **Real text stays real.** `fx-scramble` keeps the original sentence in a visually hidden span. `fx-counter` exposes only the final formatted number. `fx-shimmer` sets `role="status"`, `aria-busy="true"`, and `aria-label="Loading"`.
- **No focus traps.** Decorative effects never change semantics, focus order, or the size of the click target. `fx-magnetic`, `fx-tilt`, `fx-reveal`, and `fx-marquee` only move the inner layer, never the wrapper.
- **Clean DOM.** Light DOM only. Styles are injected once per effect in a guarded `<style id="pocketfx-<name>">` tag.
- **Safe cleanup.** Listeners, observers, and animation frames are removed in `disconnectedCallback`.

## Browser support

Evergreen Chrome, Edge, Firefox, and Safari. The code uses custom elements, `IntersectionObserver`, `ResizeObserver`, CSS custom properties, and `@property` (for the animated border angle). In browsers without `@property`, the border shows a static gradient. Browsers without `ResizeObserver` skip the marquee layout rebuild.

Safe on the server: importing any file under `src/` in Node does not touch `document` or `customElements`.

## Size budget

Each effect must stay under **1.5 KB gzipped**. `npm run size` prints a table and fails the build if any file goes over.

## Contributing

New effects and fixes are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to add an effect in 5 steps. If you use an AI coding assistant, point it at [AGENTS.md](AGENTS.md) first.

## License

[MIT](LICENSE) © Aro Rasamoela
