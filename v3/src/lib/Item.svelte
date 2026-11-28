<script lang="ts">
  import type { Snippet } from "svelte";
  import Link from "./Link.svelte";

  // One line in a list: an optional link, plus optional trailing meta (a date, an author).
  let { href, meta, children }: { href?: string; meta?: string; children: Snippet } =
    $props();
</script>

<li>
  {#if href}<Link {href}>{@render children()}</Link>{:else}{@render children()}{/if}
  {#if meta}<span class="ml-2 tabular-nums">{meta}</span>{/if}
</li>
