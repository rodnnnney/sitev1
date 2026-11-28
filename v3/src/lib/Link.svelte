<script lang="ts">
  import type { Snippet } from "svelte";

  let { href, children }: { href: string; children: Snippet } = $props();

  const external = $derived(/^https?:/.test(href));
</script>

<a
  {href}
  target={external ? "_blank" : undefined}
  rel={external ? "noopener noreferrer" : undefined}
  class="text-ink underline decoration-current decoration-1 underline-offset-2 transition-[text-decoration-color] duration-300 ease-garden hover:decoration-transparent"
  >{@render children()}</a
>
