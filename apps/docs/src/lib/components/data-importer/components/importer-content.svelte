<script module lang="ts">
  export type Step = "upload" | "sheet" | "map";

  export const stepTitle: Record<Step, string> = {
    upload: "Import file",
    sheet: "Select sheet",
    map: "Map columns",
  };

  export const stepDescription: Record<Step, string> = {
    upload: "Upload a CSV or Excel file to get started.",
    sheet: "Your file has multiple sheets. Select one to import.",
    map: "Map the columns from your file to the target fields.",
  };
</script>

<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { Sheet, Download, TriangleAlert } from "@lucide/svelte";
  import type { ColumnMapping, ImportPayload, ParsedSpreadsheet, TargetField } from "../lib/types.js";
  import { parseCsv } from "../lib/parsers/csv.js";
  import { parseXlsx } from "../lib/parsers/xlsx.js";
  import { autoMap } from "../lib/auto-map.js";
  import { applyMappings } from "../lib/normalize.js";
  import { validate } from "../lib/validators.js";
  import { downloadTemplate } from "../lib/template.js";
  import Dropzone from "./dropzone.svelte";
  import PreviewTable from "./preview-table.svelte";

  interface Props {
    targetFields: TargetField[];
    onImport: (payload: ImportPayload) => void | Promise<void>;
    uploadVariant?: "dropzone" | "input";
    step?: Step;
    onDone?: () => void;
  }

  let {
    targetFields,
    onImport,
    uploadVariant = "dropzone",
    step = $bindable<Step>("upload"),
    onDone,
  }: Props = $props();

  let data = $state<ParsedSpreadsheet | null>(null);
  let mappings = $state<ColumnMapping[]>([]);
  let isLoading = $state(false);
  let pendingFile = $state<File | null>(null);
  let sheetNames = $state<string[]>([]);
  let error = $state<{ title: string; description?: string } | null>(null);

  async function handleFile(file: File) {
    error = null;
    try {
      const ext = file.name.split(".").pop()?.toLowerCase();
      if (ext === "csv") {
        data = await parseCsv(file);
        mappings = autoMap(data.headers, targetFields);
        step = "map";
      } else {
        const result = await parseXlsx(file);
        if (result.sheetNames.length > 1) {
          pendingFile = file;
          sheetNames = result.sheetNames;
          step = "sheet";
        } else {
          if (result.data.rows.length === 0) {
            error = { title: "Sheet is empty", description: "Make sure your file has a header row followed by data." };
            return;
          }
          data = result.data;
          mappings = autoMap(data.headers, targetFields);
          step = "map";
        }
      }
    } catch (e) {
      error = { title: "Failed to read file", description: e instanceof Error ? e.message : "Unknown error." };
    }
  }

  async function handleSheetSelect(sheetName: string) {
    if (!pendingFile) return;
    error = null;
    try {
      const result = await parseXlsx(pendingFile, sheetName);
      data = result.data;
      mappings = autoMap(data.headers, targetFields);
      pendingFile = null;
      sheetNames = [];
      step = "map";
    } catch (e) {
      error = { title: "Failed to read sheet", description: e instanceof Error ? e.message : "Unknown error." };
    }
  }

  async function handleImport() {
    if (!data) return;
    error = null;
    const validationErrors = validate(data.rows, mappings, targetFields);
    if (validationErrors.length > 0) {
      const lines = validationErrors.slice(0, 3).map((e) => e.message).join("\n");
      const extra = validationErrors.length > 3 ? `\n...and ${validationErrors.length - 3} more` : "";
      error = { title: `${validationErrors.length} validation error${validationErrors.length > 1 ? "s" : ""}`, description: lines + extra };
      return;
    }
    isLoading = true;
    try {
      const rows = applyMappings(data, mappings);
      await onImport({ mappings, rows });
      reset();
      onDone?.();
    } catch (e) {
      error = { title: "Import failed", description: e instanceof Error ? e.message : "Unknown error." };
    } finally {
      isLoading = false;
    }
  }

  export function reset() {
    data = null;
    mappings = [];
    step = "upload";
    pendingFile = null;
    sheetNames = [];
    error = null;
  }

  function goBack() {
    error = null;
    step = "upload";
  }
</script>

<div class="flex flex-col gap-4">
  {#if step === "upload"}
    <Dropzone onfile={handleFile} variant={uploadVariant} />

  {:else if step === "sheet"}
    <div class="divide-y rounded-md border">
      {#each sheetNames as name (name)}
        <button
          type="button"
          class="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-muted"
          onclick={() => handleSheetSelect(name)}
        >
          <Sheet class="h-4 w-4 shrink-0 text-muted-foreground" />
          {name}
        </button>
      {/each}
    </div>

  {:else if data}
    <div class="flex min-w-0 flex-col gap-4">
      <PreviewTable {data} {targetFields} {mappings} onchange={(m) => { mappings = m; }} />
    </div>
  {/if}

  {#if error}
    <div class="flex gap-2.5 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
      <TriangleAlert class="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p class="font-medium">{error.title}</p>
        {#if error.description}<p class="mt-0.5 whitespace-pre-wrap text-xs opacity-80">{error.description}</p>{/if}
      </div>
    </div>
  {/if}

  <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
    {#if step === "upload"}
      <Button variant="ghost" size="sm" onclick={() => downloadTemplate(targetFields)}>
        <Download class="mr-2 h-4 w-4" />
        Download template
      </Button>
    {:else if step === "sheet"}
      <Button variant="outline" onclick={goBack}>Back</Button>
    {:else if data}
      <Button variant="outline" onclick={goBack}>Back</Button>
      <Button onclick={handleImport} disabled={isLoading}>
        {isLoading ? "Importing..." : "Import"}
      </Button>
    {/if}
  </div>
</div>
