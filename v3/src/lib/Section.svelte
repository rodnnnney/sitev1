<script lang="ts">
  import { onDestroy, setContext, untrack, type Snippet } from "svelte";
  import NavLink from "./NavLink.svelte";
  import { nav, type NavSection } from "./nav.svelte.ts";

  let { id, title, children }: { id: string; title: string; children: Snippet } =
    $props();

  // id/title are fixed for the life of the section.
  nav.sections.push(untrack(() => ({ id, title, blocks: [] })));
  const entry: NavSection = nav.sections[nav.sections.length - 1];
  setContext("section", entry);
  onDestroy(() => {
    nav.sections = nav.sections.filter((s) => s.id !== id);
  });
</script>

<section {id} data-section={id} class="group grid grid-cols-9 items-start gap-x-gutter">
  <nav class="sticky top-0 col-span-3 hidden pt-rest md:block">
    <ul>
      {#each entry.blocks as b (b.id)}
        <li><NavLink href="#{b.id}" active={nav.activeBlock === b.id}>{b.title}</NavLink></li>
      {/each}
    </ul>
  </nav>
  <div
    class="col-span-9 flex max-w-[34em] flex-col gap-10 pt-12 group-last:pb-12 md:col-span-6 md:pt-rest md:group-last:pb-rest"
  >
    {@render children()}
  </div>
</section>
