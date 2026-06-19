<script lang="ts">
  import { Upload, Paperclip } from "@lucide/svelte";

  interface Props {
    onfile: (file: File) => void;
    accept?: string;
    maxSizeMb?: number;
    variant?: "dropzone" | "input";
  }

  let { onfile, accept = ".csv,.xls,.xlsx", maxSizeMb = 10, variant = "dropzone" }: Props = $props();

  let isDragging = $state(false);
  let fileName = $state<string | null>(null);
  let error = $state("");

  function handleFile(file: File) {
    error = "";
    if (file.size > maxSizeMb * 1024 * 1024) {
      error = `File exceeds ${maxSizeMb}MB limit`;
      return;
    }
    fileName = file.name;
    onfile(file);
  }

  function onDrop(e: DragEvent) {
    isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file) handleFile(file);
  }

  function onChange(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) handleFile(file);
  }
</script>

{#if variant === "input"}
  <div class="flex flex-col gap-2">
    <label class="flex cursor-pointer items-center gap-2 rounded-md border bg-background px-3 py-2.5 transition-colors hover:bg-accent/40">
      <input type="file" {accept} onchange={onChange} class="sr-only" />
      <Paperclip class="h-4 w-4 shrink-0 text-muted-foreground" />
      <span class="flex-1 truncate text-sm {fileName ? 'text-foreground' : 'text-muted-foreground'}">
        {fileName ?? "No file chosen"}
      </span>
      <span class="shrink-0 rounded-md bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
        Browse
      </span>
    </label>
    <p class="text-xs text-muted-foreground">CSV, XLS, XLSX up to {maxSizeMb}MB</p>
    {#if error}<p class="text-xs text-destructive">{error}</p>{/if}
  </div>

{:else}
  <label
    class="flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border bg-background p-10 text-center transition-colors cursor-pointer hover:bg-accent/50"
    class:border-primary={isDragging}
    class:bg-accent={isDragging}
    ondragover={(e) => { e.preventDefault(); isDragging = true; }}
    ondragleave={() => (isDragging = false)}
    ondrop={(e) => { e.preventDefault(); onDrop(e); }}
  >
    <input type="file" {accept} onchange={onChange} class="sr-only" />
    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
      <Upload class="h-5 w-5 text-muted-foreground" />
    </div>
    <div>
      <p class="text-sm font-medium">Drag & drop or <span class="text-primary underline underline-offset-2">browse</span></p>
      <p class="mt-1 text-xs text-muted-foreground">CSV, XLS, XLSX up to {maxSizeMb}MB</p>
    </div>
    {#if error}<p class="text-sm text-destructive">{error}</p>{/if}
  </label>
{/if}
