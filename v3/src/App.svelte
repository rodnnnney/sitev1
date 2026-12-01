<script lang="ts">
  import SideNav from "./lib/SideNav.svelte";
  import Home from "./lib/Home.svelte";
  import PostView from "./lib/PostView.svelte";
  import Stamp from "./lib/Stamp.svelte";
  import Intro from "./lib/Intro.svelte";
  import { router, startRouter } from "./lib/router.svelte.ts";
  import { findPost } from "./lib/writing/posts.svelte.ts";

  $effect(startRouter);

  const post = $derived(findPost(router.path));
  const intro = router.path === "/";
</script>

<div class="flex min-h-svh flex-col">
  <header class="p-gutter text-center">
    <h1><a href="/" data-intro="name">Rodney Shen</a></h1>
  </header>

  <main class="grid flex-1 grid-cols-12 items-start gap-x-gutter px-gutter">
    <SideNav />
    {#if post}
      {#key post.slug}<PostView {post} />{/key}
    {:else}
      <Home />
    {/if}
  </main>

  <footer class="flex justify-end p-gutter pb-[max(20px,env(safe-area-inset-bottom))]">
    <a href="#about" aria-label="Back to top" class="text-ink"><Stamp /></a>
  </footer>
</div>

{#if intro}<Intro />{/if}
