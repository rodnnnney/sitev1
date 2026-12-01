<script lang="ts">
  import type { Snippet } from "svelte";

  let { tone = "tan", children }: { tone?: "ink" | "tan"; children: Snippet } = $props();
</script>

<p class={tone === "ink" ? "text-ink" : "text-tan"}>{@render children()}</p>
