<script lang="ts">
  import * as Table from "$lib/components/ui/table/index.js";
  import * as Select from "$lib/components/ui/select/index.js";
  import { Checkbox } from "$lib/components/ui/checkbox/index.js";
  import { ArrowRight } from "@lucide/svelte";
  import { untrack } from "svelte";
  import type { ColumnMapping, ParsedSpreadsheet, TargetField } from "../lib/types.js";

  interface Props {
    data: ParsedSpreadsheet;
    targetFields: TargetField[];
    mappings: ColumnMapping[];
    onchange: (mappings: ColumnMapping[]) => void;
  }

  let { data, targetFields, mappings, onchange }: Props = $props();

  let activeHeaders = $state<Set<string>>(untrack(() => new Set(data.headers)));

  $effect(() => {
    activeHeaders = new Set(data.headers);
  });

  function getMappedTarget(sourceColumn: string) {
    return mappings.find((m) => m.sourceColumn === sourceColumn)?.targetField ?? "";
  }

  function handleMappingChange(sourceColumn: string, targetField: string) {
    const next = mappings.filter((m) => m.sourceColumn !== sourceColumn && m.targetField !== targetField);
    if (targetField) next.push({ sourceColumn, targetField });
    onchange(next);
  }

  function toggleHeader(header: string, checked: boolean) {
    if (checked) {
      activeHeaders.add(header);
    } else {
      activeHeaders.delete(header);
      onchange(mappings.filter((m) => m.sourceColumn !== header));
    }
    activeHeaders = new Set(activeHeaders);
  }

  function getMappedLabel(header: string) {
    const key = getMappedTarget(header);
    return key ? (targetFields.find((f) => f.key === key)?.label ?? "Skip") : "Skip";
  }

  function isRequired(header: string) {
    return !!targetFields.find(
      (f) => mappings.find((m) => m.sourceColumn === header)?.targetField === f.key && f.required
    );
  }

  let visibleHeaders = $derived(data.headers.filter((h) => activeHeaders.has(h)));
  let previewRows = $derived(data.rows.slice(0, 10));
</script>

<div class="flex min-w-0 flex-col gap-2">
  <p class="text-sm text-muted-foreground">
    {data.rows.length} rows detected. Map each column to its target field.
  </p>
  <div class="h-104 min-w-0 overflow-auto rounded-md border">
    <Table.Root class="w-max min-w-full">
      <Table.Header class="bg-muted/50 sticky top-0 z-10">
        <Table.Row>
          {#each data.headers as header (header)}
            <Table.Head class="min-w-55 py-2 align-middle">
              <div class="flex items-center gap-1.5">
                {#if !isRequired(header)}
                  <Checkbox
                    checked={activeHeaders.has(header)}
                    onCheckedChange={(v) => toggleHeader(header, v === true)}
                  />
                {:else}
                  <div class="w-4 shrink-0"></div>
                {/if}
                <span class="max-w-20 shrink-0 truncate text-xs font-medium">{header}</span>
                <ArrowRight class="h-3 w-3 shrink-0 text-muted-foreground" />
                <Select.Root
                  type="single"
                  value={getMappedTarget(header)}
                  onValueChange={(v) => handleMappingChange(header, v ?? "")}
                  disabled={!activeHeaders.has(header)}
                >
                  <Select.Trigger class="h-7 min-w-24 flex-1 text-xs">
                    {getMappedLabel(header)}
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="">Skip</Select.Item>
                    {#each targetFields as field (field.key)}
                      <Select.Item value={field.key}>
                        {field.label}{field.required ? " *" : ""}
                      </Select.Item>
                    {/each}
                  </Select.Content>
                </Select.Root>
              </div>
            </Table.Head>
          {/each}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each previewRows as row, i (i)}
          <Table.Row>
            {#each visibleHeaders as header (header)}
              <Table.Cell class="max-w-45 truncate py-2 text-xs text-muted-foreground">
                {row[header] ?? "—"}
              </Table.Cell>
            {/each}
          </Table.Row>
        {/each}
      </Table.Body>
    </Table.Root>
  </div>
</div>
