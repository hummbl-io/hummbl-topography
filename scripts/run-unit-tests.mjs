import { spawnSync } from "node:child_process";
import { globSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  ...globSync("src/lib/topography/*.test.ts", { cwd: root }),
];

if (files.length === 0) {
  console.error("run-unit-tests: no test files found");
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  ["--experimental-strip-types", "--test", ...files],
  { cwd: root, stdio: "inherit" },
);

process.exit(result.status === null ? 1 : result.status);
