import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// One-star review, written by the cat: about 20 words, 1-130 chars.
const ENTRY =
  "One star. My human sits on the keyboard all day, never opening tuna. Zero laps sat on. Would not purr again.";
const MAX_CHARS = 130;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    fail(`entry is ${chars.length} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) fail("entry is blank");
  if (ENTRY.includes("\n") || ENTRY.includes("\t") || ENTRY.includes("\r")) {
    fail("entry must be a single line");
  }
  if (/[\u0000-\u001f]/.test(ENTRY)) fail("entry has a control character");
  if (/ {2,}/.test(ENTRY)) fail("entry has a double space");
  if (ENTRY.split(/\s+/).length > 22) fail("entry is far over 20 words");
  if (ENTRY !== ENTRY.trim()) fail("entry has stray surrounding whitespace");

  const arg = process.argv[2];
  const outPath = arg
    ? arg.endsWith(".txt")
      ? resolve(arg)
      : join(resolve(arg), "entry.txt")
    : join(resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output"), "entry.txt");

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
}

main();
