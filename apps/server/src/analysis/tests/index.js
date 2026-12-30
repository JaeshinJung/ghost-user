// Entry point for node --test tests/ when Node resolves the folder as a module.
import { globSync } from "node:fs";

for (const path of globSync("*/*.test.mjs", { cwd: import.meta.dirname })) {
  await import(new URL(path.replaceAll("\\", "/"), import.meta.url));
}
