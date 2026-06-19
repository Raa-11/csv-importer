<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import {
    Upload,
    Zap,
    ShieldCheck,
    Code2,
    Layers,
    Download,
    ArrowRight,
  } from "@lucide/svelte";

  const features = [
    {
      icon: Upload,
      title: "CSV & Excel support",
      desc: "Upload .csv, .xls, and .xlsx files. Automatic parsing and header detection out of the box.",
    },
    {
      icon: Zap,
      title: "Auto column mapping",
      desc: "Columns are matched to your target fields by name. Manual overrides with a single click.",
    },
    {
      icon: ShieldCheck,
      title: "Built-in validation",
      desc: "Required field checking and per-row error reporting before data reaches your app.",
    },
    {
      icon: Code2,
      title: "Fully type-safe",
      desc: "TypeScript throughout. Your target field definitions drive types across the entire flow.",
    },
    {
      icon: Layers,
      title: "You own the code",
      desc: "Files are copied directly into your project. Edit anything — no dependency to maintain.",
    },
    {
      icon: Download,
      title: "Template download",
      desc: "Generate an xlsx template with one click so users know exactly what columns to upload.",
    },
  ];

  const steps = [
    {
      n: "01",
      title: "Run the CLI",
      desc: "The CLI detects your SvelteKit project and package manager, installs required dependencies, and copies all source files into your project.",
    },
    {
      n: "02",
      title: "Code lands in your project",
      desc: "All components and utilities are placed in src/lib/components/data-importer/. You own every file from day one.",
    },
    {
      n: "03",
      title: "Customize freely",
      desc: "Modify the UI, add validation logic, connect to any backend. No black boxes, no upgrade risk.",
    },
  ];

  const workflow = ["Upload", "Parse", "Select sheet", "Preview", "Map columns", "Validate", "Import"];

  const usageCode = `<script lang="ts">
  import Importer from "$lib/components/data-importer/components/importer.svelte";

  const fields = [
    { key: "name",  label: "Name",  required: true  },
    { key: "email", label: "Email", required: true  },
    { key: "phone", label: "Phone", required: false },
  ];

  function handleImport(payload) {
    // payload.rows     — mapped & validated rows
    // payload.mappings — column mappings used
    console.log(payload.rows);
  }
<\/script>

<Importer targetFields={fields} onImport={handleImport} />`;
</script>

<!-- ── HERO ──────────────────────────────────────────────── -->
<section class="relative overflow-hidden bg-slate-900 py-28 text-center text-white">
  <div
    class="pointer-events-none absolute inset-0 opacity-[0.12]"
    style="background-image: radial-gradient(circle, #fff 1.5px, transparent 1.5px); background-size: 28px 28px;"
  ></div>
  <div
    class="pointer-events-none absolute inset-0"
    style="background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(96,165,250,0.2), transparent);"
  ></div>

  <div class="relative mx-auto max-w-3xl px-6">
    <div class="mb-6 flex justify-center">
      <span class="rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium backdrop-blur-sm">
        Open Source · Svelte 5
      </span>
    </div>

    <h1 class="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
      Spreadsheet imports<br />for Svelte
    </h1>

    <p class="mx-auto mt-6 max-w-lg text-base leading-relaxed text-slate-300">
      A CLI toolkit that generates editable source code directly into your SvelteKit project.
      CSV, XLS, XLSX — column mapping, validation, and template download included.
    </p>

    <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
      <Button
        href="/demo"
        size="lg"
        variant="ghost"
        class="gap-2 border-0 bg-white text-slate-900 hover:bg-slate-100 font-semibold"
      >
        Live Demo
        <ArrowRight class="h-4 w-4" />
      </Button>
      <Button
        href="/demo"
        size="lg"
        variant="ghost"
        class="gap-2 border-0 bg-white/10 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
      >
        Documentation
      </Button>
    </div>

    <div class="mt-10 flex justify-center">
      <code class="rounded-lg bg-white/10 px-4 py-2.5 font-mono text-sm text-slate-300 backdrop-blur-sm">
        pnpm dlx svelte-data-importer add importer
      </code>
    </div>
  </div>
</section>

<!-- ── SUPPORTED BY ──────────────────────────────────────── -->
<section class="bg-white py-5">
  <div class="mx-auto max-w-5xl px-6 flex flex-wrap items-center justify-center gap-3">
    <span class="text-xs text-gray-400 font-medium uppercase tracking-widest mr-2">Supports</span>
    {#each ["CSV", "XLS", "XLSX"] as ext}
      <Badge variant="secondary" class="text-xs font-semibold">{ext}</Badge>
    {/each}
    <span class="mx-2 text-gray-200">·</span>
    <span class="text-xs text-gray-400">Built for Svelte 5</span>
    <span class="mx-2 text-gray-200">·</span>
    <span class="text-xs text-gray-400">TypeScript-first</span>
  </div>
</section>

<!-- ── FEATURES ──────────────────────────────────────────── -->
<section class="bg-white py-24">
  <div class="mx-auto max-w-5xl px-6">
    <div class="mb-14 text-center">
      <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">Features</p>
      <h2 class="text-3xl font-bold tracking-tight text-gray-900">
        The <span class="text-blue-600">complete</span> toolkit<br />for spreadsheet imports
      </h2>
      <p class="mt-4 text-base text-gray-500">
        Everything you need to build a great data import experience for your users.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {#each features as feature (feature.title)}
      {@const Icon = feature.icon}
        <div class="rounded-xl bg-gray-50 p-6 flex flex-col gap-3 hover:bg-blue-50/50 transition-colors">
          <div class="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
            <Icon class="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <p class="font-semibold text-sm text-gray-900">{feature.title}</p>
            <p class="mt-1.5 text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ── HOW IT WORKS ──────────────────────────────────────── -->
<section class="bg-gray-50 py-24">
  <div class="mx-auto max-w-5xl px-6">
    <div class="mb-14 text-center">
      <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">How it works</p>
      <h2 class="text-3xl font-bold tracking-tight text-gray-900">
        Up and running<br />in three steps
      </h2>
    </div>

    <div class="grid grid-cols-1 gap-10 sm:grid-cols-3">
      {#each steps as step (step.n)}
        <div class="flex flex-col gap-4">
          <span class="text-6xl font-extrabold text-blue-200 select-none leading-none">{step.n}</span>
          <div>
            <p class="font-semibold text-base text-gray-900">{step.title}</p>
            <p class="mt-2 text-sm text-gray-500 leading-relaxed">{step.desc}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ── CODE EXAMPLE ──────────────────────────────────────── -->
<section class="bg-white py-24">
  <div class="mx-auto max-w-5xl px-6">
    <div class="mb-10 text-center">
      <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">Usage</p>
      <h2 class="text-3xl font-bold tracking-tight text-gray-900">As simple as this</h2>
      <p class="mt-4 text-base text-gray-500">Drop the component in. Pass your fields and an import handler.</p>
    </div>

    <div class="mx-auto max-w-3xl rounded-xl overflow-hidden shadow-md">
      <div class="flex items-center gap-2 px-4 py-3 bg-zinc-800">
        <div class="flex gap-1.5">
          <div class="w-3 h-3 rounded-full bg-zinc-600"></div>
          <div class="w-3 h-3 rounded-full bg-zinc-600"></div>
          <div class="w-3 h-3 rounded-full bg-zinc-600"></div>
        </div>
        <span class="text-xs text-zinc-400 ml-1 font-mono">+page.svelte</span>
      </div>
      <pre class="bg-zinc-950 px-6 py-5 overflow-x-auto m-0"><code class="text-sm font-mono leading-relaxed text-zinc-300 whitespace-pre">{usageCode}</code></pre>
    </div>
  </div>
</section>

<!-- ── WORKFLOW ───────────────────────────────────────────── -->
<section class="bg-gray-50 py-20">
  <div class="mx-auto max-w-5xl px-6">
    <div class="mb-10 text-center">
      <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">Import flow</p>
      <h2 class="text-3xl font-bold tracking-tight text-gray-900">Every step, handled</h2>
    </div>
    <div class="flex flex-wrap items-center justify-center gap-2">
      {#each workflow as step, i (step)}
        <span class="rounded-md bg-white px-3.5 py-2 text-sm font-medium text-gray-700 shadow-sm">
          {step}
        </span>
        {#if i < workflow.length - 1}
          <ArrowRight class="h-3.5 w-3.5 text-gray-300 shrink-0" />
        {/if}
      {/each}
    </div>
  </div>
</section>

<!-- ── CTA ────────────────────────────────────────────────── -->
<section class="relative overflow-hidden bg-slate-900 py-28 text-center text-white">
  <div
    class="pointer-events-none absolute inset-0 opacity-[0.12]"
    style="background-image: radial-gradient(circle, #fff 1.5px, transparent 1.5px); background-size: 28px 28px;"
  ></div>

  <div class="relative mx-auto max-w-2xl px-6">
    <h2 class="text-4xl font-bold tracking-tight">
      Spreadsheet imports<br />without the complexity
    </h2>
    <p class="mt-4 text-slate-400">Run the CLI, get the files, ship it.</p>

    <div class="mt-8 flex justify-center">
      <code class="rounded-lg bg-white/10 px-4 py-2.5 font-mono text-sm text-slate-300 backdrop-blur-sm">
        pnpm dlx svelte-data-importer add importer
      </code>
    </div>

    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Button
        href="/demo"
        size="lg"
        variant="ghost"
        class="gap-2 border-0 bg-white text-slate-900 hover:bg-slate-100 font-semibold"
      >
        See the demo
        <ArrowRight class="h-4 w-4" />
      </Button>
      <Button
        href="https://github.com"
        size="lg"
        variant="ghost"
        class="border-0 bg-white/10 text-white hover:bg-white/20 hover:text-white"
        target="_blank"
        rel="noopener"
      >
        View on GitHub
      </Button>
    </div>
  </div>
</section>
