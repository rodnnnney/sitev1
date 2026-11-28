<script lang="ts">
  import Stamp from "./Stamp.svelte";

  // The stamp at the very end of the page. Flip `corner` to compare sides.
  let { corner = "right" }: { corner?: "left" | "right" } = $props();
</script>

<footer class={["flex p-gutter pb-[max(20px,env(safe-area-inset-bottom))]",corner === "left" ? "justify-start" : "justify-end"]}>
  <a href="#about" aria-label="Back to top" class="text-ink">
    <Stamp />
  </a>
</footer>
