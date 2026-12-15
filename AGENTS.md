# AGENTS.md

Guidance for AI coding assistants working in this repository. Read this before you change code.

## Project in one paragraph

pocketfx is a set of ten tiny web-component effects in `src/fx-*.js`. Each file is self-contained, zero-dependency, and registers one custom element (`fx-magnetic`, `fx-tilt`, `fx-spotlight`, `fx-scramble`, `fx-border`, `fx-counter`, `fx-reveal`, `fx-confetti`, `fx-shimmer`, `fx-marquee`). `docs/` is the playground site, served by GitHub Pages from the `docs` folder. `dist/` holds the minified files and is committed so jsDelivr and npm can serve it.

## Commands

- `npm run build` regenerates `dist/` and `docs/assets/pocketfx.min.js` (the playground bundle) from `src/` with esbuild. Never edit these generated files by hand.
- `npm run size` prints raw and gzipped sizes and exits 1 if any `dist/fx-*.min.js` is over 1536 bytes gzipped.
- `npm run dev` serves the repository root so you can open `/docs/`. Use it only when you change the playground.
- `npm ci` installs the single dev dependency (`esbuild`).
- The playground is deployed with GitHub Pages at https://hey-arofia.github.io/pocketfx/. Use it to check effects without running the site locally.

Run `npm run build && npm run size` after every change to `src/`. CI also runs `git diff --exit-code -- dist docs/assets/pocketfx.min.js`, so a source change without rebuilt output fails.

## Hard rules

1. Do not write comments in code, with one exception: JSDoc comments (`/** ... */`) are allowed for public API such as methods, attributes, events, and CSS variables. Line comments (`//`) and plain block comments (`/* ... */`) are not allowed. Code must explain itself through names and small functions.
2. Do not add runtime dependencies. `esbuild` is the only dev dependency.
3. Keep each effect at or below 1.5 KB gzipped. Run `npm run size` to confirm.
4. Do not stage, commit, or push on the user's behalf unless the user asks you to.
5. Do not edit generated files in `dist/` directly.
6. Do not change the public API of an existing effect (tag name, attribute names, defaults, event names, CSS variable names) without a clear request.
7. Every new effect must have a showcase in the playground: add one object to the `EFFECTS` array in `docs/playground.js`. A pull request without a playground showcase will not be approved or merged.

## Conventions every effect follows

- **Tag names:** `fx-<name>`, lowercase.
- **Attributes:** kebab-case, all optional, with sensible defaults.
- **CSS variables:** `--fx-<effect>-<property>`. Every visual value must be overridable this way.
- **Light DOM only.** No Shadow DOM.
- **Styles:** each file injects `<style id="pocketfx-<name>">` once, guarded with `document.getElementById`.
- **Reduced motion:** check `matchMedia('(prefers-reduced-motion: reduce)')` and show a static, usable version.
- **Cleanup:** everything added in `connectedCallback` is removed in `disconnectedCallback`.
- **Double registration:** wrap `customElements.define` in a `customElements.get` check.
- **Server safety:** top-level `document` access is guarded with `typeof document !== 'undefined'`; top-level `customElements` access is guarded with `typeof customElements !== 'undefined'`.
- **Events:** custom events are prefixed (`fx-reveal-visible`) and bubble.
- **Re-entry:** an element can be disconnected and reconnected. Reset DOM and inline state so a second `connectedCallback` works.

## Adding or changing an effect

1. Start from `src/_template.js`.
2. Add the import to `src/index.js`.
3. Add a showcase: one object in `EFFECTS` in `docs/playground.js` (`tag`, `title`, `description`, `html`, `attrs`). Use `rebuild: ['attr']` when an attribute is only read on connect.
4. Document attributes and CSS variables in `README.md`.
5. Run `npm run build && npm run size`.
6. Test in the browser: mouse, touch, reduced motion, and removal from the DOM.

## Files to know

- `src/_template.js`: the starting point. Keep it tiny and valid.
- `src/index.js`: imports every effect. It is bundled to `dist/pocketfx.min.js`.
- `scripts/build.js`: esbuild minify per file plus the bundle.
- `scripts/check-size.js`: gzip budget check (1536 bytes per effect).
- `docs/playground.js`: the `EFFECTS` array drives all cards, controls, and snippets. Adding an effect means adding one object. It imports `docs/assets/pocketfx.min.js` because GitHub Pages serves only the `docs/` folder.
- `docs/index.html`, `docs/playground.css`: page shell and styles.
- `.github/workflows/ci.yml`: `npm ci`, build, size, and a `dist/` diff check.

## Common pitfalls

- `fx-marquee` wraps children in a track and clones them. On disconnect it must unwrap the original children so a reconnect does not nest tracks. Clones are `aria-hidden` and `inert`.
- `fx-reveal` hides content only after JavaScript runs (`data-fx-ready`). Never hide content from plain CSS alone, or no-JS users see nothing.
- `fx-confetti` uses one module-level canvas shared by all instances. Remove it when the last particle dies. Cap live particles at 400.
- `fx-counter` must show its final value before animating and keep `aria-label` equal to the final formatted text.
- `fx-scramble` keeps the real text in a visually hidden span and marks the animated span `aria-hidden="true"`.
- `fx-border` needs `@property --fx-border-angle` for the animation and a `var(--fx-border-angle, 0deg)` fallback for browsers without `@property`.
- `fx-tilt` writes CSS variables on the first child; the wrapper only provides perspective. Never transform the wrapper.
- `fx-magnetic` listens on `window` and ignores non-mouse pointers. The loop must stop when idle.
- Announcements, copy buttons, and no-JS fallbacks are part of the public playground. Keep them working.

## Checking your work

- `npm run build && npm run size` is the minimum gate.
- Do not add a test framework. This project has zero test dependencies by design.
- For UI changes, check the live playground at https://hey-arofia.github.io/pocketfx/. If you changed `docs/`, run `npm run dev` and open `/docs/` locally. Confirm no console errors, and try the card you touched with reduced motion on and off.
