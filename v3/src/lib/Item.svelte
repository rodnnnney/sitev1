<script lang="ts">
  import type { Snippet } from "svelte";
  import Link from "./Link.svelte";

  let { href, meta, children }: { href?: string; meta?: string; children: Snippet } =
    $props();

  const slug = $derived(href?.match(/^\/writing\/([^/]+)$/)?.[1]);
</script>

<li
  class="relative flex items-baseline justify-between gap-4 group-hover/list:opacity-35 hover:opacity-100"
>
  {#if href}<Link {href} vt={slug ? `post-${slug}` : undefined} row>{@render children()}</Link
    >{:else}{@render children()}{/if}
  {#if meta}<span class="shrink-0 tabular-nums">{meta}</span>{/if}
</li>
