import { existsSync, readFileSync } from "fs";
import { resolve } from "path";

export type PackageManager = "pnpm" | "yarn" | "npm" | "bun";

export function isSvelteKit(cwd: string): boolean {
  if (existsSync(resolve(cwd, "svelte.config.js"))) return true;
  if (existsSync(resolve(cwd, "svelte.config.ts"))) return true;
  return false;
}

export function detectPackageManager(cwd: string): PackageManager {
  if (existsSync(resolve(cwd, "bun.lockb"))) return "bun";
  if (existsSync(resolve(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (existsSync(resolve(cwd, "yarn.lock"))) return "yarn";
  return "npm";
}

export function hasShadcnSvelte(cwd: string): boolean {
  const pkgPath = resolve(cwd, "package.json");
  if (!existsSync(pkgPath)) return false;
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  return "shadcn-svelte" in allDeps || "@shadcn-svelte/cli" in allDeps;
}
