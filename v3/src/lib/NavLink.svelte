<script lang="ts">
  import type { Snippet } from "svelte";

  let { href, active = false, children }: { href: string; active?: boolean; children: Snippet } =
    $props();
</script>

<a
  {href}
  class={[
    "transition-colors duration-300 ease-garden hover:text-ink focus-visible:text-ink",
    active ? "text-ink" : "text-tan",
  ]}>{@render children()}</a
>
