<script lang="ts">
  import { onMount } from "svelte";
  import { reduceMotion } from "./motion";

  const words = [
    { key: "name", text: "Rodney Shen" },
    { key: "about", text: "About" },
    { key: "writing", text: "Writing" },
    { key: "contact", text: "Contact" },
  ];

  const CHAR_MS = 28;
  const HOLD_MS = 280;
  const FLY_MS = 850;
  const STAGGER_MS = 70;
  const EASE = "cubic-bezier(0.455, 0.03, 0.515, 0.955)";

  const reduced = reduceMotion();

  let done = $state(reduced);
  let typed = $state(0);
  let backdrop = $state<HTMLDivElement>();
  const spans: HTMLSpanElement[] = [];

  const starts = words.map((_, i) => words.slice(0, i).reduce((n, w) => n + w.text.length, 0));
  const shown = (i: number) => Math.max(0, Math.min(words[i].text.length, typed - starts[i]));

  const root = document.documentElement;
  if (!reduced) root.classList.add("intro");

  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  onMount(() => {
    if (reduced) return;
    let cancelled = false;

    (async () => {
      await Promise.race([document.fonts.ready, wait(800)]);

      const total = starts[words.length - 1] + words[words.length - 1].text.length;
      while (typed < total && !cancelled) {
        typed++;
        await wait(CHAR_MS);
      }
      await wait(HOLD_MS);
      if (cancelled) return;

      const landed: HTMLElement[] = [];
      const flights = words.map((w, i) => {
        const el = spans[i];
        const shown = [...document.querySelectorAll<HTMLElement>(`[data-intro="${w.key}"]`)].filter(
          (t) => t.getBoundingClientRect().width > 0,
        );
        const target =
          shown.find((t) => {
            const r = t.getBoundingClientRect();
            return r.bottom > 0 && r.top < innerHeight;
          }) ?? shown[0];
        const to = target?.getBoundingClientRect();
        const opts: KeyframeAnimationOptions = {
          duration: FLY_MS,
          delay: i * STAGGER_MS,
          easing: EASE,
          fill: "forwards",
        };
        if (!target || !to) {
          return el.animate([{ opacity: 1 }, { opacity: 0 }], opts).finished;
        }
        target.style.visibility = "hidden";
        landed.push(target);
        const from = el.getBoundingClientRect();
        const color = getComputedStyle(target).color;
        return el.animate(
          [
            { transform: "none" },
            { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px)`, color },
          ],
          opts,
        ).finished;
      });

      const fade = backdrop!.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FLY_MS + STAGGER_MS * (words.length - 1),
        easing: EASE,
        fill: "forwards",
      }).finished;

      await Promise.all([...flights, fade]);
      for (const t of landed) t.style.visibility = "";
      root.classList.remove("intro");
      done = true;
    })();

    return () => {
      cancelled = true;
      root.classList.remove("intro");
    };
  });
</script>

{#if !done}
  <div class="fixed inset-0 z-50" aria-hidden="true">
    <div bind:this={backdrop} class="absolute inset-0 bg-paper"></div>
    <div class="absolute inset-x-0 top-[30%] flex justify-between px-gutter md:grid md:grid-cols-4 md:gap-x-gutter">
      {#each words as w, i (w.key)}
        <div class="text-center">
          <span bind:this={spans[i]} class="inline-block whitespace-pre text-ink"
            >{w.text.slice(0, shown(i))}<span class="opacity-0">{w.text.slice(shown(i))}</span></span
          >
        </div>
      {/each}
    </div>
  </div>
{/if}
