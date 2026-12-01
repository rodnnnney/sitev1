<script lang="ts">
  import { onMount } from "svelte";
  import NavLink from "./NavLink.svelte";
  import { bodies, loadPost, type Post } from "./writing/posts.svelte.ts";
  import { headingSpy, post as reading } from "./writing/post.svelte.ts";

  let { post }: { post: Post } = $props();

  const Body = $derived(bodies[post.slug]);

  onMount(() => {
    loadPost(post);
    reading.active = "";
    return headingSpy();
  });
</script>

<article class="col-span-12 grid grid-cols-9 items-start gap-x-gutter md:col-span-9">
  <header class="col-span-9 flex flex-col pt-12 md:hidden">
    <a href="/" class="mb-2 text-tan">← Return</a>
    <!-- The name sits on the inline span, not the full-width h2, so the title's
         snapshot keeps its size while it moves. -->
    <h2 class="text-ink"><span style:view-transition-name="post-{post.slug}">{post.title}</span></h2>
    <span class="text-tan tabular-nums">{post.date}</span>
  </header>

  <nav
    class="sticky top-0 col-span-3 hidden pt-rest md:block"
    style:view-transition-name="post-meta"
    style:view-transition-class="nav-item"
  >
    <h2 class="text-ink">{post.title}</h2>
    <p class="text-tan tabular-nums">{post.date}</p>
    {#if reading.headings.length}
      <ul class="mt-4">
        {#each reading.headings as h (h.id)}
          <li><NavLink href="#{h.id}" active={reading.active === h.id}>{h.title}</NavLink></li>
        {/each}
      </ul>
    {/if}
  </nav>

  <div class="col-span-9 max-w-[38em] pt-10 pb-12 text-ink md:col-span-6 md:pt-rest md:pb-rest">
    {#if Body}<Body />{/if}
  </div>
</article>
