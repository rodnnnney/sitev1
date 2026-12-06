<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    href,
    active = false,
    intro,
    children,
  }: {
    href: string;
    active?: boolean;
    intro?: string;
    children: Snippet;
  } = $props();
</script>

<a
  {href}
  data-intro={intro}
  class={[
    "transition-colors duration-300 ease-garden hover:text-ink focus-visible:text-ink",
    active ? "text-ink" : "text-tan",
  ]}>{@render children()}</a
>
