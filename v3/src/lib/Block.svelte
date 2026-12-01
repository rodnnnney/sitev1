<script lang="ts">
  import { getContext, onDestroy, untrack, type Snippet } from "svelte";
  import type { NavSection } from "./nav.svelte.ts";

  let { id, title, children }: { id: string; title: string; children: Snippet } =
    $props();

  const section = getContext<NavSection>("section");
  const first = section.blocks.length === 0;
  section.blocks.push(untrack(() => ({ id, title })));
  onDestroy(() => {
    section.blocks = section.blocks.filter((b) => b.id !== id);
  });
</script>

<div {id} data-block={id} class="flex scroll-mt-rest flex-col gap-2">
  <h2 class="text-tan">
    {#if first}<span data-intro={section.id}>{section.title}</span>{:else}{title}{/if}
  </h2>
  <div class="flex flex-col gap-5 text-tan">{@render children()}</div>
</div>
