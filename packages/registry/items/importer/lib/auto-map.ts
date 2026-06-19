import type { ColumnMapping, TargetField } from "./types.js";

export function autoMap(
  headers: string[],
  targetFields: TargetField[]
): ColumnMapping[] {
  const mappings: ColumnMapping[] = [];
  const usedSources = new Set<string>();

  for (const field of targetFields) {
    const match = headers.find(
      (h) =>
        !usedSources.has(h) &&
        (h.toLowerCase().trim() === field.key.toLowerCase() ||
          h.toLowerCase().trim() === field.label.toLowerCase().trim())
    );

    if (match) {
      mappings.push({ sourceColumn: match, targetField: field.key });
      usedSources.add(match);
    }
  }

  return mappings;
}
