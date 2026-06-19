<script lang="ts">
  import Importer from "$lib/components/data-importer/components/importer.svelte";
  import ImporterContent from "$lib/components/data-importer/components/importer-content.svelte";
  import * as Table from "$lib/components/ui/table/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import type { ImportPayload, TargetField } from "$lib/components/data-importer/lib/types.js";

  const contactFields: TargetField[] = [
    { key: "name",    label: "Name",    required: true  },
    { key: "email",   label: "Email",   required: true  },
    { key: "phone",   label: "Phone",   required: false },
    { key: "company", label: "Company", required: false },
  ];

  const productFields: TargetField[] = [
    { key: "name",     label: "Name",     required: true  },
    { key: "sku",      label: "SKU",      required: true  },
    { key: "price",    label: "Price",    required: true  },
    { key: "category", label: "Category", required: false },
  ];

  type Contact = { id: string; name: string; email: string; phone: string; company: string };
  type Product = { id: string; name: string; sku: string; price: string; category: string };

  let contacts = $state<Contact[]>([
    { id: "1", name: "Alice Johnson", email: "alice@example.com", phone: "+1-555-0101", company: "Acme Corp"  },
    { id: "2", name: "Bob Smith",     email: "bob@example.com",   phone: "+1-555-0102", company: "Globex Inc" },
    { id: "3", name: "Carol White",   email: "carol@example.com", phone: "+1-555-0103", company: "Initech"    },
  ]);

  let products = $state<Product[]>([
    { id: "1", name: "Wireless Mouse",      sku: "WM-001", price: "$29.99", category: "Electronics" },
    { id: "2", name: "Mechanical Keyboard", sku: "KB-002", price: "$89.99", category: "Electronics" },
    { id: "3", name: "USB-C Hub",           sku: "HB-003", price: "$49.99", category: "Accessories" },
  ]);

  function handleContactImport(payload: ImportPayload) {
    contacts = [
      ...contacts,
      ...payload.rows.map((row) => ({
        id: crypto.randomUUID(),
        name:    String(row.name    ?? ""),
        email:   String(row.email   ?? ""),
        phone:   String(row.phone   ?? ""),
        company: String(row.company ?? ""),
      })),
    ];
  }

  function handleProductImport(payload: ImportPayload) {
    products = [
      ...products,
      ...payload.rows.map((row) => ({
        id: crypto.randomUUID(),
        name:     String(row.name     ?? ""),
        sku:      String(row.sku      ?? ""),
        price:    String(row.price    ?? ""),
        category: String(row.category ?? ""),
      })),
    ];
  }
</script>

<div class="mx-auto max-w-5xl px-6 py-10 flex flex-col gap-14">

  <!-- Example 1: <Importer> — modal, self-contained -->
  <div class="flex flex-col gap-4">
    <div class="flex items-start justify-between gap-4">
      <div>
        <div class="flex items-center gap-2">
          <h2 class="text-xl font-bold tracking-tight">Contacts</h2>
          <code class="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">&lt;Importer&gt;</code>
        </div>
        <p class="mt-1 text-sm text-muted-foreground">{contacts.length} contacts · Import opens in a dialog</p>
      </div>
      <Importer targetFields={contactFields} onImport={handleContactImport} />
    </div>

    <div class="rounded-lg border">
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head>Email</Table.Head>
            <Table.Head>Phone</Table.Head>
            <Table.Head>Company</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each contacts as row (row.id)}
            <Table.Row>
              <Table.Cell class="font-medium">{row.name}</Table.Cell>
              <Table.Cell>{row.email}</Table.Cell>
              <Table.Cell>{row.phone || "—"}</Table.Cell>
              <Table.Cell>
                {#if row.company}<Badge variant="secondary">{row.company}</Badge>
                {:else}<span class="text-muted-foreground">—</span>{/if}
              </Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </div>
  </div>

  <div class="border-t"></div>

  <!-- Example 2: <ImporterContent> — inline, no dialog -->
  <div class="flex flex-col gap-8 lg:flex-row lg:gap-10">
    <div class="lg:w-80 lg:shrink-0">
      <div class="flex items-center gap-2">
        <h2 class="text-xl font-bold tracking-tight">Products</h2>
        <code class="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">&lt;ImporterContent&gt;</code>
      </div>
      <p class="mt-1 text-sm text-muted-foreground">{products.length} products · Import embedded in page</p>

      <div class="mt-4 rounded-lg border bg-card p-4">
        <ImporterContent
          targetFields={productFields}
          onImport={handleProductImport}
          uploadVariant="input"
        />
      </div>
    </div>

    <div class="min-w-0 flex-1">
      <div class="rounded-lg border">
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>SKU</Table.Head>
              <Table.Head>Price</Table.Head>
              <Table.Head>Category</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {#each products as row (row.id)}
              <Table.Row>
                <Table.Cell class="font-medium">{row.name}</Table.Cell>
                <Table.Cell><code class="text-xs">{row.sku}</code></Table.Cell>
                <Table.Cell>{row.price || "—"}</Table.Cell>
                <Table.Cell>
                  {#if row.category}<Badge variant="outline">{row.category}</Badge>
                  {:else}<span class="text-muted-foreground">—</span>{/if}
                </Table.Cell>
              </Table.Row>
            {/each}
          </Table.Body>
        </Table.Root>
      </div>
    </div>
  </div>

</div>
