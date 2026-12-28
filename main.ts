// Last-Line Deduper: fastest Node 22 dedup — make.fun entry.
//
// Keep only the last occurrence of each line, ordered by that last
// occurrence. Lines compare byte-exactly: the input is read as a Buffer
// and decoded as latin1, a 1:1 byte-to-codepoint mapping, so no UTF-8
// normalization can merge or alter distinct byte lines, and re-encoding
// reproduces the original bytes exactly.
//
// Algorithm: one pass with a Map. delete+set on every line moves it to
// the end of the Map's insertion order, so after the pass the keys are
// exactly the surviving lines in last-occurrence order. O(n) time, one
// entry per distinct line. Empty lines are lines like any other; the
// single trailing newline terminates the last line and does not create
// an extra empty one.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const files = readdirSync(inDir)
  .filter((name) => statSync(join(inDir, name)).isFile())
  .sort((a, b) => Number(b.endsWith(".in")) - Number(a.endsWith(".in")) || a.localeCompare(b));
if (files.length === 0) throw new Error(`no input file in ${inDir}`);
const inputName = files[0];

const raw = readFileSync(join(inDir, inputName)).toString("latin1");
const body = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
const lines = raw === "" ? [] : body.split("\n");

const last = new Map<string, true>();
for (const line of lines) {
  last.delete(line);
  last.set(line, true);
}

const result = Buffer.from(
  last.size === 0 ? "" : [...last.keys()].join("\n") + "\n",
  "latin1",
);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), result);
writeFileSync(join(outDir, "output.txt"), result);
writeFileSync(join(outDir, inputName.replace(/\.in$/, "") + ".out"), result);
process.stdout.write(result);
