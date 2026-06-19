import { describe, it, expect, vi, beforeEach } from "vitest";

const mockRegistry = {
  items: [
    {
      name: "importer",
      description: "Spreadsheet import workflow",
      dependencies: ["papaparse", "xlsx", "zod"],
      devDependencies: ["@types/papaparse"],
      files: ["components/importer.svelte", "lib/types.ts"],
    },
  ],
};

vi.mock("fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("fs")>();
  return {
    ...actual,
    readFileSync: (path: string, encoding: string) => {
      if (String(path).endsWith("registry.json")) {
        return JSON.stringify(mockRegistry);
      }
      return actual.readFileSync(path, encoding as BufferEncoding);
    },
  };
});

const { getRegistryItem } = await import("../registry.js");

describe("getRegistryItem", () => {
  it("returns the correct item by name", () => {
    const item = getRegistryItem("importer");
    expect(item.name).toBe("importer");
    expect(item.dependencies).toContain("papaparse");
    expect(item.dependencies).toContain("xlsx");
    expect(item.devDependencies).toContain("@types/papaparse");
    expect(item.files.length).toBeGreaterThan(0);
  });

  it("throws when component is not in registry", () => {
    expect(() => getRegistryItem("nonexistent")).toThrow(
      'Component "nonexistent" not found in registry'
    );
  });
});
