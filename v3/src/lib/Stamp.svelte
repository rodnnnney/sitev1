<script lang="ts">
  import { onMount } from "svelte";

  // Oval stamp logo: a fixed mark in the middle with a ring of text that
  // keeps travelling around it. `{host}` in the ring becomes the domain the
  // site is being served from (RODNEY.LOL, LOCALHOST:5173, ...).
  let {
    mark = "RS",
    ring: template = "ENGINEER · SINCE 2004 · NEW YORK, NY · {host} · ",
    seconds = 24,
    class: className = "w-[140px]",
  }: { mark?: string; ring?: string; seconds?: number; class?: string } = $props();

  const uid = $props.id();

  const ring = $derived(template.replaceAll("{host}", location.host.toUpperCase()));

  // Geometry in a 200 × 140 box.
  const cx = 100;
  const cy = 70;
  const rx = 76;
  const ry = 50;

  // Ellipse circumference (Ramanujan). The ring text is stretched to exactly
  // one lap so its end meets its start with no gap.
  const lap =
    Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

  // The path runs clockwise around the ellipse twice. The text covers one lap,
  // and sliding it forward by one lap brings it back to where it started, so
  // the loop is seamless.
  const loop = `A ${rx},${ry} 0 1 1 ${cx + rx},${cy} A ${rx},${ry} 0 1 1 ${cx - rx},${cy}`;
  const track = `M ${cx - rx},${cy} ${loop} ${loop}`;

  let svg: SVGSVGElement;
  let moving = $state(false);

  onMount(() => {
    moving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
</script>

<svg
  bind:this={svg}
  class={["block h-auto overflow-visible fill-current", className]}
  viewBox="0 0 200 140"
  role="img"
  aria-label="{mark}: {ring}"
  onmouseenter={() => svg.pauseAnimations()}
  onmouseleave={() => svg.unpauseAnimations()}
>
  <defs>
    <path id="{uid}-track" d={track} />
  </defs>

  <text class="text-[11.5px] font-medium tracking-[0.06em] whitespace-pre">
    <textPath href="#{uid}-track" textLength={lap} lengthAdjust="spacing">
      {ring}
      {#if moving}
        <animate attributeName="startOffset" from="0" to={lap} dur="{seconds}s" repeatCount="indefinite" />
      {/if}
    </textPath>
  </text>

  <text
    class="text-[46px] font-medium tracking-[-0.02em]"
    x={cx}
    y={cy}
    text-anchor="middle"
    dominant-baseline="central">{mark}</text
  >
</svg>
