<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    href,
    vt,
    row = false,
    children,
  }: { href: string; vt?: string; row?: boolean; children: Snippet } = $props();

  const external = $derived(/^https?:/.test(href));
</script>

<a
  {href}
  target={external ? "_blank" : undefined}
  rel={external ? "noopener noreferrer" : undefined}
  style:view-transition-name={vt}
  class={[
    "text-ink",
    row
      ? "after:absolute after:inset-0"
      : "underline decoration-current decoration-1 underline-offset-2 transition-[text-decoration-color] duration-300 ease-garden hover:decoration-transparent",
  ]}
  >{@render children()}{#if external}&nbsp;↗{/if}</a
>
