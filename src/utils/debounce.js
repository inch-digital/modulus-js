// Run fn after resize, only when the width changed (ignores mobile URL-bar height changes).
export function debounceOnWidthChange(fn, ms) {
  let last = innerWidth;
  let timer;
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
