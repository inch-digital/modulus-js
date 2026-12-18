// FUNCTION REGISTRY: the one place that decides what runs when.
// Gate page features with has('[data-…]') so a page only runs what it contains.
import { state, has, hasScrollTrigger } from "./state.js";
import { initLenis, lenisResize } from "./lenis.js";
import { initNav } from "../components/nav.js";
import { initWebflowForms } from "../components/forms.js";
import { initMaskTextScrollReveal } from "../features/split-reveal.js";
import { initScrollToAnchorLenis } from "../features/anchor-scroll.js";

// Runs on first load only
export function initOnceFunctions() {
  if (state.onceFunctionsInitialized) return;
  state.onceFunctionsInitialized = true;

  initLenis();
  initNav();
  // if (has('[data-something]')) initSomething();
}

// Runs before the enter animation
export function initBeforeEnterFunctions(next) {
  state.nextPage = next || document;
  // if (has('[data-something]')) initSomething();
}

// Runs after the enter animation (and after first load)
export function initAfterEnterFunctions(next) {
  state.nextPage = next || document;

  initWebflowForms();
  lenisResize();
  if (hasScrollTrigger) ScrollTrigger.refresh();

  if (has("[data-split]")) initMaskTextScrollReveal();
  if (has("[data-anchor-target]")) initScrollToAnchorLenis();
  // if (has('[data-something]')) initSomething();
}
