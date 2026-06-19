import * as XLSX from "xlsx";
import type { ParsedSpreadsheet } from "../types.js";

export interface XlsxResult {
  data: ParsedSpreadsheet;
  sheetNames: string[];
}

export function parseXlsx(file: File, sheetName?: string): Promise<XlsxResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const buffer = e.target?.result;
        if (!buffer) throw new Error("Failed to read file.");
        const workbook = XLSX.read(new Uint8Array(buffer as ArrayBuffer), { type: "array" });
        if (workbook.SheetNames.length === 0) throw new Error("Workbook contains no sheets.");
        const selected = sheetName ?? workbook.SheetNames[0];
        const sheet = workbook.Sheets[selected];
        if (!sheet) throw new Error(`Sheet "${selected}" not found.`);
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: null });
        // Only throw when a specific sheet was explicitly chosen; if this is the
        // initial probe (no sheetName), return empty data so the caller can still
        // read sheetNames and show the sheet-selector for multi-sheet workbooks.
        if (rows.length === 0 && sheetName !== undefined) {
          throw new Error(`Sheet "${sheetName}" has no data rows. Make sure it has a header row followed by data.`);
        }
        const headers = rows.length > 0 ? Object.keys(rows[0]) : [];
        resolve({ data: { headers, rows }, sheetNames: workbook.SheetNames });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error(reader.error?.message ?? "File read error."));
    reader.readAsArrayBuffer(file);
  });
}
