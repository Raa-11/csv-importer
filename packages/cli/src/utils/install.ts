import { execSync, spawnSync } from "child_process";
import type { PackageManager } from "./detect.js";

const installCommands: Record<PackageManager, string> = {
  pnpm: "pnpm add",
  yarn: "yarn add",
  npm: "npm install",
  bun: "bun add",
};

const devFlag: Record<PackageManager, string> = {
  pnpm: "-D",
  yarn: "-D",
  npm: "--save-dev",
  bun: "-d",
};

export function installDependencies(
  deps: string[],
  devDeps: string[],
  pm: PackageManager,
  cwd: string
): void {
  if (deps.length > 0) {
    execSync(`${installCommands[pm]} ${deps.join(" ")}`, { cwd, stdio: "inherit" });
  }
  if (devDeps.length > 0) {
    execSync(`${installCommands[pm]} ${devFlag[pm]} ${devDeps.join(" ")}`, { cwd, stdio: "inherit" });
  }
}

const dlxCommands: Record<PackageManager, string> = {
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  npm: "npx",
  bun: "bunx",
};

export function installShadcnComponents(
  components: string[],
  pm: PackageManager,
  cwd: string
): void {
  if (components.length === 0) return;

  const cmd = dlxCommands[pm];
  const args = [
    ...cmd.split(" "),
    "shadcn-svelte@latest",
    "add",
    ...components,
    "--overwrite",
    "--skip-preflight",
  ];

  // pipe "yes\n" ke stdin untuk konfirmasi prompt otomatis
  spawnSync(args[0], args.slice(1), {
    cwd,
    stdio: ["pipe", "inherit", "inherit"],
    input: "yes\n",
    shell: true,
  });
}
