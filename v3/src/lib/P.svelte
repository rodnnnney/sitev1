<script lang="ts" module>
  /** How dense the text colour is, from solid ink down to barely there. */
  export type Tone = "ink" | "dim" | "tan" | "faint";

  const tones: Record<Tone, string> = {
    ink: "text-ink",
    dim: "text-dim",
    tan: "text-tan",
    faint: "text-faint",
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    tone = "tan",
    class: className = "",
    children,
    ...rest
  }: { tone?: Tone; children: Snippet } & HTMLAttributes<HTMLParagraphElement> =
    $props();
</script>

<p {...rest} class={[tones[tone], className]}>{@render children()}</p>
