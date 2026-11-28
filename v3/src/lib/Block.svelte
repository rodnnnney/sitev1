<script lang="ts">
  import { getContext, onDestroy, untrack, type Snippet } from "svelte";
  import type { NavSection } from "./nav.svelte.ts";

  let { id, title, children }: { id: string; title: string; children: Snippet } =
    $props();

  // id/title are fixed for the life of the block.
  const section = getContext<NavSection>("section");
  section.blocks.push(untrack(() => ({ id, title })));
  onDestroy(() => {
    section.blocks = section.blocks.filter((b) => b.id !== id);
  });
</script>

<div {id} data-block={id} class="flex scroll-mt-rest flex-col gap-2">
  <h2>
    <span class="block text-tan">{section.title}</span>
    <span class="block">{title}</span>
  </h2>
  <!-- Body copy defaults to tan; <P tone> overrides it. -->
  <div class="flex flex-col gap-5 text-tan">{@render children()}</div>
</div>
