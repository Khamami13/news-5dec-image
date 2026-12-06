import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(repoDir, "entry.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(source);
copyFileSync(source, target);

// Confirm the copy is byte-for-byte identical to the repository image.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error(`output mismatch: ${target} differs from ${source}`);
}
console.log(`wrote ${target} (${bytes.length} bytes)`);
