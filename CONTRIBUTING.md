# Contributing to pocketfx

Thanks for wanting to help. The goal is simple: small, self-contained, accessible, zero-dependency effects that anyone can copy into any project.

## Add an effect in 5 steps

1. Copy `src/_template.js` to `src/fx-yourname.js`.
2. Implement the effect following the conventions below.
3. Import it in `src/index.js` and add a showcase for it to the `EFFECTS` array in `docs/playground.js`.
4. Run `npm run build && npm run size`.
5. Open a pull request using the template and attach a short screen recording.

That is the whole contribution flow. One file, one import, one playground object.

## Conventions

These are decided once. Do not rethink them in a pull request.

- **Tag names:** `fx-<name>`, always lowercase.
- **Attributes:** kebab-case, all optional, with sensible defaults, for example `strength="0.3"`.
- **CSS variables:** `--fx-<effect>-<property>`, for example `--fx-tilt-glare-color`. Every visual value must be overridable this way.
- **Light DOM only.** No Shadow DOM, so users can style children with their normal CSS.
- **Styles:** each file injects its own `<style id="pocketfx-<name>">` once, guarded so it never duplicates.
- **Reduced motion:** every effect checks `matchMedia('(prefers-reduced-motion: reduce)')` and shows a static, fully usable version.
- **Cleanup:** anything added in `connectedCallback` (listeners, observers, animation frames) is removed in `disconnectedCallback`.
- **Safe to register twice:** wrap `customElements.define` in a `customElements.get` check.
- **Safe on the server:** wrap top-level `document` access in `typeof document !== 'undefined'`.
- **Events:** custom events are prefixed, for example `fx-reveal-visible`, and bubble.
- **Size budget:** under 1.5 KB gzipped per effect.
- **Comments:** do not write comments in code, with one exception: JSDoc comments (`/** ... */`) are allowed for public API such as methods, attributes, events, and CSS variables. Line comments (`//`) and plain block comments (`/* ... */`) are not allowed.
- **`dist/` is committed:** run `npm run build` and include `dist/` and `docs/assets/pocketfx.min.js` in your pull request. CI fails if they do not match `src/`. The playground imports `docs/assets/pocketfx.min.js` because GitHub Pages serves only the `docs/` folder.

## The playground

The playground is deployed with GitHub Pages at https://hey-arofia.github.io/pocketfx/. Use it to try the effects. You do not need to run anything to see them.

Every effect must have a showcase in the playground. Add one object to the `EFFECTS` array in `docs/playground.js`. A pull request without a playground showcase will not be approved or merged.

To work on the playground locally:

```bash
npm install
npm run dev
```

`npm run dev` serves the repository root. Open `http://localhost:3000/docs/` to use the playground.

The object looks like this:

```js
{
  tag: 'fx-sparkle',
  title: 'Sparkle',
  description: 'One line that explains what it does.',
  html: '<button class="demo-btn" type="button">Sparkle</button>',
  attrs: [
    { name: 'count', type: 'range', min: 1, max: 20, step: 1, default: 8 }
  ]
}
```

Supported control types: `range` (`min`, `max`, `step`, `unit`), `toggle` (boolean attribute), `select` (`options`), `text`, and `color`. Attributes that start with `--` are CSS variables and render inside `style="..."` in the snippet. Add `rebuild: ['attr-name']` when an attribute is only read on connect and the element must be recreated when it changes.

## Before you open a pull request

- `npm run build && npm run size` passes.
- The effect works with a mouse, and does nothing harmful on touch.
- Reduced motion shows a static, usable version. Test it in DevTools: Rendering, Emulate CSS media feature `prefers-reduced-motion: reduce`.
- Removing the element from the DOM leaves no listeners or animation frames behind.
- The effect has a showcase in `docs/playground.js`, and it is listed in the README and in `src/index.js`.
- A short screen recording or GIF is attached to the pull request.

## Reporting bugs and proposing effects

Use the issue templates: Bug report for problems, New effect idea for proposals. For security or conduct problems, contact the maintainer directly instead of opening a public issue.

## License

By contributing, you agree that your contributions are licensed under the MIT License.
