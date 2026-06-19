import { defineConfig } from "tsup";
import fsExtra from "fs-extra";
import { resolve } from "path";

const { copySync } = fsExtra;

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  clean: true,
  banner: {
    js: "#!/usr/bin/env node",
  },
  async onSuccess() {
    const registryRoot = resolve("../registry");
    copySync(`${registryRoot}/registry.json`, "dist/registry.json");
    copySync(`${registryRoot}/items`, "dist/items");
  },
});
