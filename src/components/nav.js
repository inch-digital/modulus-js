import { lenisStop, lenisStart } from "../core/lenis.js";

// Mobile menu: .nav[data-nav="open|closed"], [data-menu-toggle], .nav-links, .nav-icon
export function initNav() {
  const navWrap = document.querySelector(".nav");
  if (!navWrap) return;

  const menuToggles = navWrap.querySelectorAll("[data-menu-toggle]");
  const navMenuWrap = navWrap.querySelector(".nav-links");
  const navIcon = navWrap.querySelector(".nav-icon");

  gsap.matchMedia().add("(max-width: 767px)", () => {
    gsap.set(navMenuWrap, { yPercent: -105, display: "flex" });
  });

  const tl = gsap.timeline();

  const openNav = () => {
    navWrap.setAttribute("data-nav", "open");
    lenisStop();
    tl.clear().to(navMenuWrap, { yPercent: 0 }).to(navIcon, { rotate: 135 }, "<");
  };

  const closeNav = () => {
    navWrap.setAttribute("data-nav", "closed");
    lenisStart();
    tl.clear().to(navMenuWrap, { yPercent: -105 }).to(navIcon, { rotate: 0 }, "<");
  };

  menuToggles.forEach((toggle) =>
    toggle.addEventListener("click", () =>
      navWrap.getAttribute("data-nav") === "open" ? closeNav() : openNav()
    )
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navWrap.getAttribute("data-nav") === "open") closeNav();
  });
}
