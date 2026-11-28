// Sections and blocks register themselves here as they render, so the navs
// build from the markup and nothing has to be listed twice.
export type NavBlock = { id: string; title: string };
export type NavSection = { id: string; title: string; blocks: NavBlock[] };

export const nav = $state({
  sections: [] as NavSection[],
  activeSection: "",
  activeBlock: "",
});

/** Marks whichever section and block sits in the middle of the screen as active. */
export function scrollSpy() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.dataset.section) nav.activeSection = el.dataset.section;
        if (el.dataset.block) nav.activeBlock = el.dataset.block;
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  document
    .querySelectorAll("[data-section],[data-block]")
    .forEach((el) => io.observe(el));
  return () => io.disconnect();
}
