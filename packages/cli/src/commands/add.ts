import { Command } from "commander";
import prompts from "prompts";
import pc from "picocolors";
import { resolve } from "path";
import { isSvelteKit, detectPackageManager, hasShadcnSvelte } from "../utils/detect.js";
import { getRegistryItem, getItemsDir } from "../utils/registry.js";
import { installDependencies, installShadcnComponents } from "../utils/install.js";
import { copyRegistryFiles } from "../utils/copy.js";

export const addCommand = new Command()
  .name("add")
  .description("Add a component to your project")
  .argument("<component>", "component to add (e.g. importer)")
  .option("-c, --cwd <path>", "working directory", process.cwd())
  .action(async (component: string, opts: { cwd: string }) => {
    const cwd = resolve(opts.cwd);

    // 1. Deteksi SvelteKit
    if (!isSvelteKit(cwd)) {
      console.error(pc.red("✖ SvelteKit project not detected."));
      console.error(pc.dim("  Make sure you run this inside a SvelteKit project."));
      process.exit(1);
    }

    // 2. Ambil item dari registry
    let item;
    try {
      item = getRegistryItem(component);
    } catch {
      console.error(pc.red(`✖ Component "${component}" not found in registry.`));
      process.exit(1);
    }

    // 3. Deteksi package manager
    const pm = detectPackageManager(cwd);
    console.log(pc.dim(`  Using ${pm}`));

    // 4. Cek shadcn-svelte
    if (!hasShadcnSvelte(cwd)) {
      const { install } = await prompts({
        type: "confirm",
        name: "install",
        message: "shadcn-svelte not detected. Install it now?",
        initial: true,
      });

      if (install) {
        console.log(pc.dim("  Installing shadcn-svelte..."));
        installDependencies([], ["shadcn-svelte"], pm, cwd);
      }
    }

    // 5. Install shadcn-svelte components yang dibutuhkan
    if (item.shadcnComponents?.length > 0) {
      console.log(pc.dim(`  Adding shadcn-svelte components: ${item.shadcnComponents.join(", ")}...`));
      installShadcnComponents(item.shadcnComponents, pm, cwd);
      console.log(pc.green("✔ shadcn-svelte components added."));
    }

    // 6. Konfirmasi install dependencies
    if (item.dependencies.length > 0 || item.devDependencies.length > 0) {
      const allDeps = [
        ...item.dependencies,
        ...item.devDependencies.map((d) => `${d} (dev)`),
      ];

      const { confirm } = await prompts({
        type: "confirm",
        name: "confirm",
        message: `Install dependencies?\n  ${allDeps.join(", ")}`,
        initial: true,
      });

      if (!confirm) {
        console.log(pc.yellow("  Skipped dependency installation."));
      } else {
        console.log(pc.dim("  Installing dependencies..."));
        installDependencies(item.dependencies, item.devDependencies, pm, cwd);
        console.log(pc.green("✔ Dependencies installed."));
      }
    }

    // 7. Copy files ke project user
    const targetDir = resolve(cwd, "src/lib/components/data-importer");
    const itemsDir = getItemsDir();

    console.log(pc.dim(`  Copying files to ${pc.cyan("src/lib/components/data-importer")}...`));
    copyRegistryFiles(component, itemsDir, item.files, targetDir);

    // 8. Done
    console.log(pc.green(`\n✔ ${item.description} added successfully!\n`));
    console.log(pc.bold("  Usage:"));
    console.log(pc.dim(`
  <script>
    import Importer from "$lib/components/data-importer/components/importer.svelte";

    const fields = [
      { key: "name", label: "Name", required: true },
      { key: "email", label: "Email", required: true },
    ];

    function handleImport(payload) {
      console.log(payload.rows);
    }
  </script>

  <Importer targetFields={fields} onImport={handleImport} />
`));
  });
