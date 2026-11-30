import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One star: the chef reheated yesterday's kibble, the bed is his dirty laundry, and the staff woke me at 3 a.m. for cuddles — I live here, send help.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
