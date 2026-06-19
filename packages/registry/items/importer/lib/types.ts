export interface ParsedSpreadsheet {
  headers: string[];
  rows: Record<string, unknown>[];
}

export interface ColumnMapping {
  sourceColumn: string;
  targetField: string;
}

export interface TargetField {
  key: string;
  label: string;
  required: boolean;
}

export interface ValidationError {
  row: number;
  field: string;
  message: string;
}

export interface ImportPayload {
  mappings: ColumnMapping[];
  rows: Record<string, unknown>[];
}
