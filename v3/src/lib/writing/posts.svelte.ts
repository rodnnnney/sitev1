import type { Component } from "svelte";

export type Post = {
  slug: string;
  title: string;
  date: string;
  load: () => Promise<{ default: Component }>;
};

export const posts: Post[] = [
  { slug: "parquet", title: "Parquet", date: "11/10/26", load: () => import("./Parquet.svelte") },
  { slug: "bubbleologist", title: "Bubbleologist", date: "14/10/25", load: () => import("./Bubbleologist.svelte") },
  { slug: "pace-factor", title: "Pace Factor", date: "06/06/25", load: () => import("./PaceFactor.svelte") },
];

export const reading = [
  { title: "Boom: Bubbles and the End of Stagnation", author: "Byrne Hobart & Tobias Huber", href: "https://press.stripe.com/boom" },
  { title: "The Inner Ring", author: "C.S. Lewis", href: "https://www.lewissociety.org/innerring/" },
  { title: "The Bitter Lesson", author: "Rich Sutton", href: "https://www.cs.utexas.edu/~eunsol/courses/data/bitter_lesson.pdf" },
  { title: "The Alchemist", author: "Paulo Coelho", href: "https://www.amazon.com/dp/0062315005" },
];

export const bodies: Record<string, Component> = $state({});

export const findPost = (path: string) =>
  posts.find((p) => path.replace(/\/$/, "") === `/writing/${p.slug}`);

export async function loadPost(post: Post | undefined) {
  if (post && !bodies[post.slug]) bodies[post.slug] = (await post.load()).default;
}
