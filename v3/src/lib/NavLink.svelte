<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    href,
    active = false,
    intro,
    vt,
    children,
  }: {
    href: string;
    active?: boolean;
    intro?: string;
    vt?: string;
    children: Snippet;
  } = $props();
</script>

<a
  {href}
  data-intro={intro}
  style:view-transition-name={vt}
  style:view-transition-class={vt ? "nav-item" : undefined}
  class={[
    "transition-colors duration-300 ease-garden hover:text-ink focus-visible:text-ink",
    active ? "text-ink" : "text-tan",
  ]}>{@render children()}</a
>
