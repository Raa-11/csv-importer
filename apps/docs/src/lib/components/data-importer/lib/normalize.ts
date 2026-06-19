import type { ColumnMapping, ParsedSpreadsheet } from "./types.js";

export function applyMappings(
  data: ParsedSpreadsheet,
  mappings: ColumnMapping[]
): Record<string, unknown>[] {
  return data.rows.map((row) => {
    const mapped: Record<string, unknown> = {};
    for (const { sourceColumn, targetField } of mappings) {
      mapped[targetField] = row[sourceColumn] ?? null;
    }
    return mapped;
  });
}
