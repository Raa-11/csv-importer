import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mkdirSync, writeFileSync, rmSync } from "fs";
import { join } from "path";
import { tmpdir } from "os";
import { isSvelteKit, detectPackageManager, hasShadcnSvelte } from "../detect.js";

let tmpDir: string;

beforeEach(() => {
  tmpDir = mkdirSync(join(tmpdir(), `cli-test-${Date.now()}`), { recursive: true }) as string;
});

afterEach(() => {
  rmSync(tmpDir, { recursive: true, force: true });
});

describe("isSvelteKit", () => {
  it("returns true when svelte.config.js exists", () => {
    writeFileSync(join(tmpDir, "svelte.config.js"), "");
    expect(isSvelteKit(tmpDir)).toBe(true);
  });

  it("returns true when svelte.config.ts exists", () => {
    writeFileSync(join(tmpDir, "svelte.config.ts"), "");
    expect(isSvelteKit(tmpDir)).toBe(true);
  });

  it("returns false when no svelte config exists", () => {
    expect(isSvelteKit(tmpDir)).toBe(false);
  });
});

describe("detectPackageManager", () => {
  it("detects bun via bun.lockb (highest priority)", () => {
    writeFileSync(join(tmpDir, "bun.lockb"), "");
    expect(detectPackageManager(tmpDir)).toBe("bun");
  });

  it("detects pnpm via pnpm-lock.yaml", () => {
    writeFileSync(join(tmpDir, "pnpm-lock.yaml"), "");
    expect(detectPackageManager(tmpDir)).toBe("pnpm");
  });

  it("detects yarn via yarn.lock", () => {
    writeFileSync(join(tmpDir, "yarn.lock"), "");
    expect(detectPackageManager(tmpDir)).toBe("yarn");
  });

  it("falls back to npm when no lockfile exists", () => {
    expect(detectPackageManager(tmpDir)).toBe("npm");
  });
});

describe("hasShadcnSvelte", () => {
  it("returns true when shadcn-svelte is in dependencies", () => {
    writeFileSync(
      join(tmpDir, "package.json"),
      JSON.stringify({ dependencies: { "shadcn-svelte": "^0.10.0" } })
    );
    expect(hasShadcnSvelte(tmpDir)).toBe(true);
  });

  it("returns true when shadcn-svelte is in devDependencies", () => {
    writeFileSync(
      join(tmpDir, "package.json"),
      JSON.stringify({ devDependencies: { "shadcn-svelte": "^0.10.0" } })
    );
    expect(hasShadcnSvelte(tmpDir)).toBe(true);
  });

  it("returns false when shadcn-svelte is not present", () => {
    writeFileSync(
      join(tmpDir, "package.json"),
      JSON.stringify({ dependencies: { svelte: "^5.0.0" } })
    );
    expect(hasShadcnSvelte(tmpDir)).toBe(false);
  });

  it("returns false when package.json does not exist", () => {
    expect(hasShadcnSvelte(tmpDir)).toBe(false);
  });
});
