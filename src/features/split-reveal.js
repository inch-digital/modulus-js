import { state } from "../core/state.js";
import { splitConfig } from "../core/config.js";

// [data-split="heading"] + optional data-split-reveal="lines|words|chars"
export function initMaskTextScrollReveal() {
  state.nextPage.querySelectorAll('[data-split="heading"]').forEach((heading) => {
    const type = heading.dataset.splitReveal || "lines";
    const typesToSplit =
      type === "lines" ? ["lines"] : type === "words" ? ["lines", "words"] : ["lines", "words", "chars"];

    SplitText.create(heading, {
      type: typesToSplit.join(", "),
      mask: "lines",
      autoSplit: true,
      linesClass: "line",
      wordsClass: "word",
      charsClass: "letter",
      onSplit(instance) {
        const config = splitConfig[type];
        return gsap.from(instance[type], {
          yPercent: 110,
          duration: config.duration,
          stagger: config.stagger,
          ease: "expo.out",
          scrollTrigger: { trigger: heading, start: "clamp(top 80%)", once: true },
        });
      },
    });
  });
}
