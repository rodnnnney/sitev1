<script lang="ts">
  import type { Snippet } from "svelte";

  let { children }: { children: Snippet } = $props();
</script>

<header class="pointer-events-none z-10 p-gutter text-center md:fixed md:inset-x-0 md:top-0">
  <h1>{@render children()}</h1>
</header>
