<script lang="ts">
  import NavLink from "./NavLink.svelte";
  import { nav } from "./nav.svelte.ts";
  import { goHome, router } from "./router.svelte.ts";
  import { findPost, posts } from "./writing/posts.svelte.ts";

  const current = $derived(findPost(router.path));

  function onKey(e: KeyboardEvent) {
    if (e.key === "Escape" && current && !e.defaultPrevented) goHome();
  }
</script>

<svelte:window onkeydown={onKey} />

<nav class="sticky top-0 col-span-3 hidden pt-rest md:block">
  {#if current}
    <a
      href="/"
      class="mb-4 block text-tan transition-colors duration-300 ease-garden hover:text-ink focus-visible:text-ink"
      style:view-transition-name="nav-back"
      style:view-transition-class="nav-item">← Return</a
    >
  {/if}
  <ul>
    {#if current}
      {#each posts as p (p.slug)}
        <li>
          <NavLink href="/writing/{p.slug}" vt="post-{p.slug}" active={p === current}>{p.title}</NavLink>
        </li>
      {/each}
    {:else}
      {#each nav.sections as s (s.id)}
        <li>
          <NavLink href="#{s.id}" intro={s.id} vt="nav-{s.id}" active={nav.activeSection === s.id}>{s.title}</NavLink>
        </li>
      {/each}
    {/if}
  </ul>
</nav>
