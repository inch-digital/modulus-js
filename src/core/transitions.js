import { state } from "./state.js";
import { resetPage } from "./page.js";

export function runPageOnceAnimation(next) {
  const tl = gsap.timeline();
  tl.call(() => resetPage(next), null, 0);
  return tl;
}

export function runPageLeaveAnimation(current) {
  const tl = gsap.timeline({ onComplete: () => current.remove() });

  if (state.reducedMotion) return tl.set(current, { autoAlpha: 0 });

  tl.to(current, { yPercent: -100, duration: 0.6 });
  return tl;
}

export function runPageEnterAnimation(next) {
  const tl = gsap.timeline();

  if (state.reducedMotion) {
    tl.set(next, { autoAlpha: 1 });
  } else {
    tl.add("startEnter", 0);
    tl.fromTo(next, { yPercent: 100 }, { yPercent: 0 }, "startEnter");
  }

  tl.add("pageReady");
  tl.call(resetPage, [next], "pageReady");

  return new Promise((resolve) => tl.call(resolve, null, "pageReady"));
}
