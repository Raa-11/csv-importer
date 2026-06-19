<script lang="ts">
  import * as Dialog from "$lib/components/ui/dialog/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import { Upload } from "@lucide/svelte";
  import type { ImportPayload, TargetField } from "../lib/types.js";
  import ImporterContent, { type Step, stepTitle, stepDescription } from "./importer-content.svelte";

  interface Props {
    targetFields: TargetField[];
    onImport: (payload: ImportPayload) => void | Promise<void>;
    uploadVariant?: "dropzone" | "input";
  }

  let { targetFields, onImport, uploadVariant = "dropzone" }: Props = $props();

  let open = $state(false);
  let step = $state<Step>("upload");

  const dialogSize = $derived(step === "map" ? "sm:max-w-5xl" : "sm:max-w-lg");

  function handleOpenChange(value: boolean) {
    open = value;
  }
</script>

<Dialog.Root {open} onOpenChange={handleOpenChange}>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button {...props}>
        <Upload class="mr-2 h-4 w-4" />
        Import
      </Button>
    {/snippet}
  </Dialog.Trigger>

  <Dialog.Content class={dialogSize}>
    <Dialog.Header>
      <Dialog.Title>{stepTitle[step]}</Dialog.Title>
      <Dialog.Description>{stepDescription[step]}</Dialog.Description>
    </Dialog.Header>

    <ImporterContent
      {targetFields}
      {onImport}
      {uploadVariant}
      bind:step
      onDone={() => { open = false; }}
    />
  </Dialog.Content>
</Dialog.Root>
