import fs from "node:fs";
import path from "node:path";

// Server-only. Never import this from a "use client" component.
export function publicFileExists(relativePath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relativePath));
  } catch {
    return false;
  }
}
