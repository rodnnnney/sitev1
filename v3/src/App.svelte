<script lang="ts">
  import { onMount } from "svelte";
  import Header from "./lib/Header.svelte";
  import SideNav from "./lib/SideNav.svelte";
  import Section from "./lib/Section.svelte";
  import Block from "./lib/Block.svelte";
  import P from "./lib/P.svelte";
  import Item from "./lib/Item.svelte";
  import Logo from "./lib/Logo.svelte";
  import { scrollSpy } from "./lib/nav.svelte.ts";

  onMount(scrollSpy);
</script>

<div class="flex min-h-svh flex-col">
<Header>Rodney Shen</Header>

<main class="grid flex-1 grid-cols-12 items-start gap-x-gutter px-gutter">
  <SideNav />

  <div class="col-span-12 md:col-span-9">
    <Section id="about" title="About">
      <Block id="about-intro" title="Intro">
        <P tone="ink">
          I'm Rodney, I've lost track on the number of gap semesters I've taken because I'm having such a good time at TextQL.
          I'm a techno-optimist, curious about everything in technology: its history, its philosophy, its implications, and (obviously) its implementations.
        </P>
        <P>Outside of tech, I love to travel, run, and discover new restaurants and music.</P>
      </Block>
    </Section>

    <Section id="writing" title="Writing">
      <Block id="writing-posts" title="Posts">
        <ul>
          <Item href="/writing/parquet" meta="11/10/26">Parquet</Item>
          <Item href="/writing/bubbleologist" meta="14/10/25">Bubbleologist</Item>
          <Item href="/writing/pace-factor" meta="06/06/25">Pace Factor</Item>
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
</main>

<Logo corner="right" />
</div>
