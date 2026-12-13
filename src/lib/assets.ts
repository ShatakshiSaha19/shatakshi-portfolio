import fs from "node:fs";
import path from "node:path";

/** Server-only: true if a file exists in /public. Runs at build time for the static page. */
export function publicFileExists(src: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
  } catch {
    return false;
  }
}
