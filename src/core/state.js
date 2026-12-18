// Shared mutable state. Import `state` and read/write its fields;
// never re-declare these as module-level lets elsewhere.
const rmMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

export const state = {
  lenis: null,
  nextPage: document, // container of the page that is entering (scope for feature lookups)
  onceFunctionsInitialized: false,
  reducedMotion: rmMQ.matches,
};

rmMQ.addEventListener?.("change", (e) => (state.reducedMotion = e.matches));

// Libraries loaded by Webflow (GSAP) or by <script> tags in the site footer (Lenis, Barba).
export const hasLenis = typeof window.Lenis !== "undefined";
export const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

// Does the entering page contain this selector?
export const has = (selector) => !!state.nextPage.querySelector(selector);
