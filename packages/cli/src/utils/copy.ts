import fsExtra from "fs-extra";
const { copySync, ensureDirSync } = fsExtra;
import { resolve, dirname } from "path";

export function copyRegistryFiles(
  itemName: string,
  itemsDir: string,
  files: string[],
  targetDir: string
): void {
  ensureDirSync(targetDir);

  for (const file of files) {
    const src = resolve(itemsDir, itemName, file);
    const dest = resolve(targetDir, file);
    ensureDirSync(dirname(dest));
    copySync(src, dest);
  }
}
