export const durationDefault = 0.6;
export const staggerDefault = 0.05;

export const splitConfig = {
  lines: { duration: 0.8, stagger: 0.08 },
  words: { duration: 0.6, stagger: 0.06 },
  chars: { duration: 0.4, stagger: 0.01 },
};

// data-page-theme on the Barba container -> values for nav and transition
export const themeConfig = {
  light: { nav: "dark", transition: "light" },
  dark: { nav: "light", transition: "dark" },
};

export function setupGsap() {
  gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger);
  CustomEase.create("ease-in-out", "0.6, 0.05, 0, 1");
  CustomEase.create("ease-out", "0.19, 0.87, 0.32, 0.93");
  gsap.defaults({ ease: "ease-in-out", duration: durationDefault });
}
