<script lang="ts">
  import { onMount } from "svelte";

  const mark = "RS";
  const seconds = 24;
  const uid = $props.id();
  const ring = `ENGINEER · SINCE 2004 · NEW YORK, NY · ${location.host.toUpperCase()} · `;

  const cx = 100;
  const cy = 70;
  const rx = 76;
  const ry = 50;

  const lap =
    Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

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
  class="block h-auto w-[140px] overflow-visible fill-current"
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
