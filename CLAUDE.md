# modulus-js

Global JavaScript for Webflow sites built on the Modulus v4 starter (Inch). Replaces the old Slater project.

## Stack
- Barba.js (@barba/core) and Lenis are loaded via `<script>` tags in the Webflow footer, as globals (`barba`, `Lenis`).
- GSAP and its plugins come from Webflow's built-in GSAP setting (global `gsap`, `ScrollTrigger`, `SplitText`, `CustomEase`).
- This repo is bundled by Vite into one IIFE file: `dist/main.js`, served from jsDelivr.
- Do NOT import gsap/barba/lenis from npm; always use the globals.

## Structure
- `src/main.js`: entry; sets up GSAP and starts Barba.
- `src/core/`: state, config, Lenis, theme, page reset, Barba hooks and transitions, function registry.
- `src/components/`: code tied to persistent Webflow components (nav, forms).
- `src/features/`: per-page features, gated by `has(selector)` in `registry.js`.
- `src/utils/`: small helpers.

## Conventions
- New feature: create `src/features/<name>.js` exporting `init<Name>()`, register it in `initAfterEnterFunctions` in `src/core/registry.js`, gated with `has('[data-...]')`.
- Always query inside `state.nextPage` (the Barba container), never `document`, so features work after page transitions.
- Clean up (kill tweens, ScrollTriggers, SplitText, listeners) in a matching cleanup if a feature persists state.
- Respect `state.reducedMotion`.
- Use data attributes as hooks (`data-split`, `data-anchor-target`, `data-page-theme`, ...), never Webflow classes. See the Modulus rules doc for the attribute list.
- Use `state.lenis?.scrollTo` for scrolling.
- Keep code plain ES modules, no TypeScript, no framework.

## Release
- `npm run dev` serves `src/` on http://localhost:5173 for the `?dev` loader.
- `npm run release` bumps the patch version, builds, commits `dist/`, tags and pushes. Then bump `VERSION` in the Webflow loader snippet (`loader/webflow-footer.html`).
- `dist/` is committed on purpose: jsDelivr serves it from the git tag.
