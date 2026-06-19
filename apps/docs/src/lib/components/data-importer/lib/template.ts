import * as XLSX from "xlsx";
import type { TargetField } from "./types.js";

export function downloadTemplate(targetFields: TargetField[], filename = "import-template.xlsx"): void {
  const headers = targetFields.map((f) => f.label);
  const ws = XLSX.utils.aoa_to_sheet([headers]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Template");
  XLSX.writeFile(wb, filename);
}
