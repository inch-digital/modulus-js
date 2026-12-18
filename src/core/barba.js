import { hasScrollTrigger } from "./state.js";
import { lenisStop, lenisStart, lenisResize } from "./lenis.js";
import { applyThemeFrom } from "./theme.js";
import { initBarbaNavUpdate } from "./page.js";
import { initOnceFunctions, initBeforeEnterFunctions, initAfterEnterFunctions } from "./registry.js";
import { runPageOnceAnimation, runPageLeaveAnimation, runPageEnterAnimation } from "./transitions.js";

export function initBarba() {
  barba.hooks.beforeEnter((data) => {
    // Put the new container on top during the sync transition
    gsap.set(data.next.container, { position: "fixed", top: 0, left: 0, right: 0 });
    lenisStop();
    initBeforeEnterFunctions(data.next.container);
    applyThemeFrom(data.next.container);
  });

  barba.hooks.afterLeave(() => {
    if (hasScrollTrigger) ScrollTrigger.getAll().forEach((t) => t.kill());
  });

  barba.hooks.enter((data) => initBarbaNavUpdate(data));

  barba.hooks.afterEnter((data) => {
    initAfterEnterFunctions(data.next.container);
    lenisResize();
    lenisStart();
    if (hasScrollTrigger) ScrollTrigger.refresh();
  });

  barba.init({
    debug: import.meta.env.DEV, // logs only during local development
    timeout: 7000,
    preventRunning: true,
    transitions: [
      {
        name: "default",
        sync: true,
        async once(data) {
          initOnceFunctions();
          return runPageOnceAnimation(data.next.container);
        },
        async leave(data) {
          return runPageLeaveAnimation(data.current.container);
        },
        async enter(data) {
          return runPageEnterAnimation(data.next.container);
        },
      },
    ],
  });
}
