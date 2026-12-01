<script lang="ts">
  import { onMount } from "svelte";
  import Section from "./Section.svelte";
  import Block from "./Block.svelte";
  import P from "./P.svelte";
  import Item from "./Item.svelte";
  import { scrollSpy } from "./nav.svelte.ts";
  import { posts, reading } from "./writing/posts.svelte.ts";

  onMount(scrollSpy);

  const list = "group/list *:-mx-2 *:px-2 *:py-1 *:hover:bg-shade-50";
</script>

<div class="col-span-12 md:col-span-9">
  <Section id="about" title="About">
    <Block id="about-intro" title="Intro">
      <P tone="ink">
        I'm Rodney. I've lost track of the number of gap semesters I've taken because I'm having <em>such a good time</em> at TextQL.
        I'm a techno-optimist, curious about everything in technology: its history, its philosophy, its implications, and (obviously) its implementations.
      </P>
      <P>Outside of tech, I love to travel, run, and discover new restaurants and music.</P>
    </Block>
  </Section>

  <Section id="writing" title="Writing">
    <Block id="writing-posts" title="Posts">
      <ul class={list}>
        {#each posts as p (p.slug)}
          <Item href="/writing/{p.slug}" meta={p.date}>{p.title}</Item>
        {/each}
      </ul>
    </Block>
    <Block id="writing-recs" title="Recs">
      <ul class={list}>
        {#each reading as r (r.href)}
          <Item href={r.href} meta={r.author} stack>{r.title}</Item>
        {/each}
      </ul>
    </Block>
  </Section>

  <Section id="contact" title="Contact">
    <Block id="contact-links" title="Links">
      <ul>
        <Item href="https://x.com/992rodney">x (twitter)</Item>
        <Item href="https://github.com/rodnnnney">github</Item>
        <Item href="mailto:rodneyshenn@gmail.com">email</Item>
      </ul>
    </Block>
  </Section>
</div>
