import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { resolve, dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

interface RegistryItem {
  name: string;
  description: string;
  dependencies: string[];
  devDependencies: string[];
  shadcnComponents: string[];
  files: string[];
}

interface Registry {
  items: RegistryItem[];
}

function getRegistryDir(): string {
  return __dirname;
}

export function getRegistryItem(name: string): RegistryItem {
  const registryPath = resolve(getRegistryDir(), "registry.json");
  const registry: Registry = JSON.parse(readFileSync(registryPath, "utf-8"));
  const item = registry.items.find((i) => i.name === name);
  if (!item) throw new Error(`Component "${name}" not found in registry`);
  return item;
}

export function getItemsDir(): string {
  return resolve(getRegistryDir(), "items");
}
