<script lang="ts">
  import type { Snippet } from "svelte";
  import Link from "./Link.svelte";

  let {
    href,
    meta,
    stack = false,
    children,
  }: { href?: string; meta?: string; stack?: boolean; children: Snippet } = $props();
</script>

<li
  class={[
    "relative flex justify-between group-hover/list:opacity-35 hover:opacity-100",
    stack ? "flex-col md:flex-row md:items-baseline md:gap-x-4" : "items-baseline gap-x-4",
  ]}
>
  {#if href}<Link {href} row>{@render children()}</Link
    >{:else}{@render children()}{/if}
  {#if meta}<span class="shrink-0 tabular-nums">{meta}</span>{/if}
</li>
