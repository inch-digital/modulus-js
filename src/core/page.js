import { lenisResize, lenisStart } from "./lenis.js";

export function resetPage(container) {
  window.scrollTo(0, 0);
  gsap.set(container, { clearProps: "position,top,left,right" });
  lenisResize();
  lenisStart();
}

// Sync aria-current and classes of nav items marked [data-barba-update]
export function initBarbaNavUpdate(data) {
  const tpl = document.createElement("template");
  tpl.innerHTML = data.next.html.trim();
  const nextNodes = tpl.content.querySelectorAll("[data-barba-update]");
  const currentNodes = document.querySelectorAll("nav [data-barba-update]");

  currentNodes.forEach((curr, index) => {
    const next = nextNodes[index];
    if (!next) return;

    const newStatus = next.getAttribute("aria-current");
    if (newStatus !== null) curr.setAttribute("aria-current", newStatus);
    else curr.removeAttribute("aria-current");

    curr.setAttribute("class", next.getAttribute("class") || "");
  });
}
