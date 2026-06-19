import type { ColumnMapping, TargetField, ValidationError } from "./types.js";

export function validate(
  rows: Record<string, unknown>[],
  mappings: ColumnMapping[],
  targetFields: TargetField[]
): ValidationError[] {
  const errors: ValidationError[] = [];
  const fieldMap = new Map(targetFields.map((f) => [f.key, f]));
  const mappedTargets = new Set(mappings.map((m) => m.targetField));

  for (const field of targetFields) {
    if (field.required && !mappedTargets.has(field.key)) {
      errors.push({ row: -1, field: field.key, message: `"${field.label}" is required but not mapped` });
    }
  }

  rows.forEach((row, i) => {
    for (const { sourceColumn, targetField } of mappings) {
      const field = fieldMap.get(targetField);
      if (!field?.required) continue;
      const value = row[sourceColumn];
      if (value === undefined || value === null || value === "") {
        errors.push({ row: i + 1, field: targetField, message: `"${field.label}" is empty on row ${i + 1}` });
      }
    }
  });

  return errors;
}
