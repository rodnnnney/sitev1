export type Heading = { id: string; title: string };

export const post = $state({
  headings: [] as Heading[],
  active: "",
});

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function headingSpy() {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) post.active = e.target.id;
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  document.querySelectorAll("[data-heading]").forEach((el) => io.observe(el));
  return () => io.disconnect();
}
