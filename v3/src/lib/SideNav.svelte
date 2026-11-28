<script lang="ts">
  import NavLink from "./NavLink.svelte";
  import { nav } from "./nav.svelte.ts";
</script>

<nav class="sticky top-rest col-span-3 hidden md:block">
  <ul>
    {#each nav.sections as s (s.id)}
      <li><NavLink href="#{s.id}" active={nav.activeSection === s.id}>{s.title}</NavLink></li>
    {/each}
  </ul>
</nav>
