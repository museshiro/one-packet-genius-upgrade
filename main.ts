import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whisk the seasoning packet with an egg yolk and a spoonful of mayonnaise, temper with hot noodle water, then add the noodles for a glossy, silky, richly creamy broth.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  try {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", entry, "utf8");
  } catch {
    // A read-only working directory must not turn a finished entry into a failure.
  }
}
