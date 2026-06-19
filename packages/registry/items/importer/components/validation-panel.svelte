<script lang="ts">
  import { AlertCircle } from "@lucide/svelte";
  import type { ValidationError } from "../lib/types.js";

  interface Props {
    errors: ValidationError[];
  }

  let { errors }: Props = $props();
</script>

{#if errors.length > 0}
  <div class="flex items-start gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
    <AlertCircle class="h-4 w-4 text-destructive mt-0.5 shrink-0" />
    <div class="flex flex-col gap-1">
      <p class="text-sm font-medium text-destructive">
        {errors.length} validation {errors.length === 1 ? "error" : "errors"}
      </p>
      <ul class="text-xs text-destructive/80 space-y-0.5">
        {#each errors.slice(0, 5) as err}
          <li>{err.message}</li>
        {/each}
        {#if errors.length > 5}
          <li class="text-destructive/60">...and {errors.length - 5} more</li>
        {/if}
      </ul>
    </div>
  </div>
{/if}
