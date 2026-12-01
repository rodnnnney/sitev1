<script lang="ts">
  import { onDestroy, untrack } from "svelte";
  import { post, slugify } from "./post.svelte.ts";

  let { title }: { title: string } = $props();

  const id = untrack(() => slugify(title));
  post.headings.push(untrack(() => ({ id, title })));
  onDestroy(() => {
    post.headings = post.headings.filter((h) => h.id !== id);
  });
</script>

<h2 {id} data-heading class="scroll-mt-rest pt-6 font-medium text-ink">{title}</h2>
