# modulus-js

Global JavaScript for Webflow sites built on the Modulus v4 starter (Inch). Replaces Slater.
This repo is a GitHub template: every client site gets its own copy (`inch-digital/<client>-js`).

## Stack
- Everything lives in ONE file: `src/global.js`, the Osmo Barba boilerplate. Keep that structure; do not split it into modules (Rik's choice).
- Barba.js and Lenis are loaded via `<script>` tags in the Webflow footer, as globals (`barba`, `Lenis`).
- GSAP and its plugins come from Webflow's built-in GSAP setting (globals `gsap`, `ScrollTrigger`, `SplitText`, `CustomEase`).
- Vite builds `src/global.js` into one IIFE file, `dist/main.js`, served from jsDelivr.
- Do NOT import gsap/barba/lenis from npm; always use the globals.

## Sections in src/global.js (keep this order)
GLOBAL SETTINGS, FUNCTION REGISTRY, PAGE TRANSITIONS, BARBA HOOKS + INIT, GENERIC + HELPERS, WEBFLOW SPA FORMS + TURNSTILE RESET, YOUR FUNCTIONS GO BELOW HERE.

## Conventions
- New feature: add `function initSomething()` under "YOUR FUNCTIONS GO BELOW HERE" and register it in `initAfterEnterFunctions` with `if (has('[data-something]')) initSomething();`.
- Query inside `nextPage` (the Barba container), never `document`, so features work after page transitions.
- Kill tweens, ScrollTriggers, SplitText and listeners when a page leaves if a feature keeps state.
- Respect `reducedMotion`.
- Use data attributes as hooks (`data-split`, `data-anchor-target`, `data-page-theme`, ...), never Webflow classes. See the Modulus rules doc.
- Scroll with `lenis?.scrollTo`.
- Plain JavaScript, no TypeScript, no framework.

## Release
- `npm run dev` serves `src/` on http://localhost:5173 for the `?dev` loader.
- `npm run release` bumps the patch version, builds, commits `dist/`, tags and pushes. Then bump `VERSION` in the site's Webflow loader.
- `dist/` is committed on purpose: jsDelivr serves it from the git tag.
