import { state } from "../core/state.js";

const easeInOutQuart = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - Math.pow(-2 * x + 2, 4) / 2);

// [data-anchor-target="#section"] -> smooth scroll with Lenis
export function initScrollToAnchorLenis() {
  state.nextPage.querySelectorAll("[data-anchor-target]").forEach((el) => {
    el.addEventListener("click", () => {
      state.lenis?.scrollTo(el.getAttribute("data-anchor-target"), {
        easing: easeInOutQuart,
        duration: 1.2,
        offset: -100,
      });
    });
  });
}
