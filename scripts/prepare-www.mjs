// Copies the site into www/ for the Capacitor builds.
// The site stays the one real copy at the top level.

import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "www");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const entries = await readdir(root);
let copied = 0;

for (const entry of entries) {
  if (entry.endsWith(".html") || entry === "assets") {
    await cp(path.join(root, entry), path.join(out, entry), { recursive: true });
    copied += 1;
  }
}

console.log("www/ built from " + copied + " site entries");
