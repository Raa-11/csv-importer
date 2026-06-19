import Papa from "papaparse";
import type { ParsedSpreadsheet } from "../types.js";

export function parseCsv(file: File): Promise<ParsedSpreadsheet> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, unknown>>(file, {
      header: true,
      skipEmptyLines: true,
      complete(results) {
        const headers = results.meta.fields ?? [];
        resolve({ headers, rows: results.data });
      },
      error(error) {
        reject(error);
      },
    });
  });
}
