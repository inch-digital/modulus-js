// Modulus JS entry. Expects in the Webflow site:
// - GSAP + CustomEase, SplitText, ScrollTrigger (Webflow site settings → GSAP)
// - Lenis and Barba via <script> tags in the site footer, before the loader
import { setupGsap } from "./core/config.js";
import { initBarba } from "./core/barba.js";

history.scrollRestoration = "manual";
setupGsap();
initBarba();
