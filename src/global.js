// Modulus JS - global.js
// Osmo Barba boilerplate.
// Built by Vite to dist/main.js and served via jsDelivr.


// -----------------------------------------
// GLOBAL SETTINGS
// -----------------------------------------

gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger);

history.scrollRestoration = "manual";

let lenis = null;
let nextPage = document;
let onceFunctionsInitialized = false;

const hasLenis = typeof window.Lenis !== "undefined";
const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

const rmMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
let reducedMotion = rmMQ.matches;
rmMQ.addEventListener?.("change", e => (reducedMotion = e.matches));
rmMQ.addListener?.(e => (reducedMotion = e.matches)); 

const has = (s) => !!nextPage.querySelector(s);

let staggerDefault = 0.05;
let durationDefault = 0.6;

const splitConfig = {
  lines: { duration: 0.8, stagger: 0.08 },
  words: { duration: 0.6, stagger: 0.06 },
  chars: { duration: 0.4, stagger: 0.01 }
}

CustomEase.create("ease-in-out", "0.6, 0.05, 0, 1");
CustomEase.create("ease-out", "0.19, 0.87, 0.32, 0.93");
gsap.defaults({ ease: "ease-in-out", duration: durationDefault });


// -----------------------------------------
// FUNCTION REGISTRY
// -----------------------------------------

function initOnceFunctions() {
  if (onceFunctionsInitialized) return;
  onceFunctionsInitialized = true;

  initLenis();
  initNav();
  
  // Runs once on first load
  // if (has('[data-something]')) initSomething();

}

function initBeforeEnterFunctions(next) {
  nextPage = next || document;
  
  // Runs before the enter animation
  // if (has('[data-something]')) initSomething();
}

function initAfterEnterFunctions(next) {
  nextPage = next || document;
  
  initWebflowForms();
  
  // Runs after enter animation completes
  // if (has('[data-something]')) initSomething();
  
  if(hasLenis){
    lenis.resize();
  }
  
  if (hasScrollTrigger) {
    ScrollTrigger.refresh();
  }
  
  if (has('[data-split]')) initMaskTextScrollReveal();

  if (has('[data-anchor-target]')) initScrollToAnchorLenis();
  
}



// -----------------------------------------
// PAGE TRANSITIONS
// -----------------------------------------
// Osmo: Masked Window Page Transition
// Needs <div data-transition-wrap><div data-transition-dark></div></div> outside the Barba container.

function runPageOnceAnimation(next) {
  const tl = gsap.timeline();

  tl.call(() => {
    resetPage(next)
  }, null, 0);

  return tl;
}

function runPageLeaveAnimation(current, next) {
  const parent = current.parentElement || document.body;
  const transitionWrap = document.querySelector("[data-transition-wrap]");
  const transitionDark = transitionWrap.querySelector("[data-transition-dark]");
  
  // Helper function to prepare transition structure
  const { wrapper } = prepareForTransition(parent, current, next);
  
  const tl = gsap.timeline({
    onComplete: () => {
      wrapper.replaceWith(next);
      gsap.set(next, {clearProps: "all" });
    }
  });
  
  if (reducedMotion) {
    // Immediate swap behavior if user prefers reduced motion
    return tl.set(current, { autoAlpha: 0 });
  }
  
  tl.set(transitionWrap, {
    zIndex: 2
  });
  
  tl.fromTo(transitionDark, {
    autoAlpha: 0
  },{
    autoAlpha: 0.2,
    duration: 1.2,
  });  

  tl.to(wrapper, {
    yPercent: 0,
    duration: 1,
  }, "<");

  tl.to(wrapper, {
    duration: 1.2,
    clipPath: "inset(0% round 0em)"
  }, "<");
  
  tl.to(current, {
    y: "-10vh",
    scale: 1.2,
    duration: 1.2,
    overwrite: "auto"
  }, "<");
  
  tl.set(transitionDark, {
    autoAlpha: 0,
  });
  
  return tl;
}

function runPageEnterAnimation(next){
  const tl = gsap.timeline();
  
  if (reducedMotion) {
    // Immediate swap behavior if user prefers reduced motion
    tl.set(next, { autoAlpha: 1 });
    tl.add("pageReady")
    tl.call(resetPage, [next], "pageReady");
    return new Promise(resolve => tl.call(resolve, null, "pageReady"));
  }

  tl.add("pageReady");
  tl.call(resetPage, [next], "pageReady");

  return new Promise(resolve => {
    tl.call(resolve, null, "pageReady");
  });
}

function prepareForTransition(parent, current, next){

  const scrollY = window.scrollY;

  // Freeze current page in place
  gsap.set(current, {
    position: "fixed",
    top: -scrollY,
    left: 0,
    width: "100%",
    overflow: "hidden"
  });

  // Reset browser scroll so next page starts correctly
  window.scrollTo(0, 0);

  // Create wrapper
  const wrapper = document.createElement("div");
  wrapper.className = "page-transition__wrapper";

  parent.insertBefore(wrapper, next);
  wrapper.appendChild(next);

  gsap.set(wrapper, {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    width: "100%",
    height: "100vh",
    yPercent: 50,
    overflow: "clip",
    zIndex: 5,
    transformStyle: "preserve-3d",
    willChange: "transform, clip-path",
    clipPath: "inset(50% round 3em)",
  });

  return { wrapper };
}


// -----------------------------------------
// BARBA HOOKS + INIT
// -----------------------------------------

barba.hooks.beforeEnter(data => {
  // Position new container on top
  gsap.set(data.next.container, {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
  });
  
  if (lenis && typeof lenis.stop === "function") {
    lenis.stop();
  }
  
  initBeforeEnterFunctions(data.next.container);
  applyThemeFrom(data.next.container);
});

barba.hooks.afterLeave(() => {
  if(hasScrollTrigger){
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }
});

barba.hooks.enter(data => {
  initBarbaNavUpdate(data);
})

barba.hooks.afterEnter(data => {
  // Run page functions
  initAfterEnterFunctions(data.next.container);
  
  // Settle
  if(hasLenis){
    lenis.resize();
    lenis.start();    
  }
  
  if(hasScrollTrigger){
    ScrollTrigger.refresh(); 
  }
});

barba.init({
  debug: import.meta.env.DEV, // true with ?dev (localhost), false in the build
  timeout: 7000,
  preventRunning: true,
  transitions: [
    {
      name: "default",
      sync: true,
      
      // First load
      async once(data) {
        initOnceFunctions();

        return runPageOnceAnimation(data.next.container);
      },

      // Current page leaves
      async leave(data) {
        return runPageLeaveAnimation(data.current.container, data.next.container);
      },

      // New page enters
      async enter(data) {
        return runPageEnterAnimation(data.next.container);
      }
    }
  ],
});



// -----------------------------------------
// GENERIC + HELPERS
// -----------------------------------------

const themeConfig = {
  light: {
    nav: "dark",
    transition: "light"
  },
  dark: {
    nav: "light",
    transition: "dark"
  }
};

function applyThemeFrom(container) {
  const pageTheme = container?.dataset?.pageTheme || "light";
  const config = themeConfig[pageTheme] || themeConfig.light;
  
  document.body.dataset.pageTheme = pageTheme;
  const transitionEl = document.querySelector('[data-theme-transition]');
  if (transitionEl) {
    transitionEl.dataset.themeTransition = config.transition;
  }

  const nav = document.querySelector('[data-theme-nav]');
  if (nav) {
    nav.dataset.themeNav = config.nav;
  }
}

function initLenis() {
  if (lenis) return; // already created
  if (!hasLenis) return;

  lenis = new Lenis({
    lerp: 0.165,
    wheelMultiplier: 1.25,
  });

  if (hasScrollTrigger) {
    lenis.on("scroll", ScrollTrigger.update);
  }

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
}

function resetPage(container){
  window.scrollTo(0, 0);
  gsap.set(container, { clearProps: "position,top,left,right" });
  
  if(hasLenis){
    lenis.resize();
    lenis.start();    
  }
}

function debounceOnWidthChange(fn, ms) {
  let last = innerWidth,
    timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (innerWidth !== last) {
        last = innerWidth;
        fn.apply(this, args);
      }
    }, ms);
  };
}

function initBarbaNavUpdate(data) {
  var tpl = document.createElement('template');
  tpl.innerHTML = data.next.html.trim();
  var nextNodes = tpl.content.querySelectorAll('[data-barba-update]');
  var currentNodes = document.querySelectorAll('nav [data-barba-update]');

  currentNodes.forEach(function (curr, index) {
    var next = nextNodes[index];
    if (!next) return;

    // Aria-current sync
    var newStatus = next.getAttribute('aria-current');
    if (newStatus !== null) {
      curr.setAttribute('aria-current', newStatus);
    } else {
      curr.removeAttribute('aria-current');
    }

    // Class list sync
    var newClassList = next.getAttribute('class') || '';
    curr.setAttribute('class', newClassList);
  });
}

function initNav() {
  
  let navWrap = document.querySelector(".nav")
  let menuToggles = navWrap.querySelectorAll("[data-menu-toggle]")
  let state = navWrap.getAttribute("data-nav")
  
  let navMenuWrap = navWrap.querySelector('.nav-links')
  let navIcon = navWrap.querySelector('.nav-icon')
  
  const mm = gsap.matchMedia();

  mm.add("(max-width: 767px)", () => {
    gsap.set(navMenuWrap, { yPercent: -105, display: 'flex' });
  });

  let tl = gsap.timeline();

  const openNav = () => {
    navWrap.setAttribute("data-nav", "open")
    lenis.stop();

    tl.clear()
      .to(navMenuWrap, { yPercent: 0 })
      .to(navIcon, { rotate: 135 }, '<')
  }

  const closeNav = () => {
    navWrap.setAttribute("data-nav", "closed")
    lenis.start();

    tl.clear()
      .to(navMenuWrap, { yPercent: -105 })
      .to(navIcon, { rotate: 0 }, '<')
  }

  // Toggle menu open / close depending on its current state
  menuToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      state = navWrap.getAttribute("data-nav");
      if (state === "open") {
        closeNav();
      } else {
        openNav();
      }
    });
  });

  // If menu is open, you can close it using the "escape" key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navWrap.getAttribute("data-nav") === "open") {
      closeNav();
    }
  });
}

// -----------------------------------------
// WEBFLOW SPA FORMS + TURNSTILE RESET
// -----------------------------------------

let webflowFormsFirstLoad = true;

function initWebflowForms() {
  if (webflowFormsFirstLoad) {
    webflowFormsFirstLoad = false;
    return;
  }
  requestAnimationFrame(() => {
    resetWebflowForms();
    resetTurnstile();
  });
}

function resetWebflowForms() {
  const w = window.Webflow;
  if (!w) return;
  w.destroy();
  w.ready();
  if (w.require) {
    const forms = w.require("forms");
    if (forms && forms.preview) forms.preview();
  }
  document.querySelectorAll(".w-form").forEach((wrapper) => {
    wrapper.classList.remove("w-form-loading");
    wrapper.querySelectorAll('[type="submit"]').forEach((btn) => {
      btn.classList.remove("w-form-loading");
      btn.removeAttribute("disabled");
    });
  });
}

function resetTurnstile() {
  if (!window.turnstile) return;
  document.querySelectorAll(".w-form form").forEach((form) => {
    const sitekey = form.getAttribute("data-turnstile-sitekey");
    if (!sitekey) return;
    form.querySelectorAll('[id^="cf-chl-widget"]').forEach((el) => el.remove());
    form.querySelectorAll(".cf-turnstile").forEach((el) => el.remove());
    const container = document.createElement("div");
    form.appendChild(container);
    window.turnstile.render(container, { sitekey });
  });
}

// -----------------------------------------
// YOUR FUNCTIONS GO BELOW HERE
// -----------------------------------------

function initMaskTextScrollReveal() {
  nextPage.querySelectorAll('[data-split="heading"]').forEach(heading => {
    // Find the split type, the default is 'lines'
    const type = heading.dataset.splitReveal || 'lines'
    const typesToSplit =
      type === 'lines' ? ['lines'] :
      type === 'words' ? ['lines','words'] :
      ['lines','words','chars']
    
    // Split the text
    SplitText.create(heading, {
      type: typesToSplit.join(', '), // split into required elements
      mask: 'lines', // wrap each line in an overflow:hidden div
      autoSplit: true,
      linesClass: 'line',
      wordsClass: 'word',
      charsClass: 'letter',
      onSplit: function(instance) {
        const targets = instance[type] // Register animation targets
        const config = splitConfig[type] // Find matching duration and stagger from our splitConfig
        
        return gsap.from(targets, {
          yPercent: 110,
          duration: config.duration,
          stagger: config.stagger,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: heading,
            start: 'clamp(top 80%)',
            once: true
          }
        });
      }
    })
  })

}

function initScrollToAnchorLenis() {
  nextPage.querySelectorAll("[data-anchor-target]").forEach(element => {
    element.addEventListener("click", function () {
      const targetScrollToAnchorLenis = this.getAttribute("data-anchor-target");

      lenis?.scrollTo(targetScrollToAnchorLenis, {
        easing: (x) => (x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2),
        duration: 1.2,
        offset: -100
      });
    });
  });
}


