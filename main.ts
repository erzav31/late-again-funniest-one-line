// Late Again: Funniest One-Line Excuse — make.fun entry
// Writes one line (1-159 characters) to /output/entry.txt. The line: the
// driver changes a flat tyre in 12 minutes, only to find the spare is flat
// too — the backup fails worse than the original, in a straight face a boss
// might actually hear.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I changed my flat tyre in 12 minutes, then found the spare was flat too.";

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
  // not only white space, exactly one line, no trailing newline.
  const line = LINE.trim();
  const words = line.split(/\s+/).filter(Boolean).length;
  if (line.length < 1 || line.length > 159 || line.includes("\n")) {
    throw new Error(`line must be one line of 1-159 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Verify the round-trip: what was written is exactly the gated line —
  // same text, same byte length (72 bytes), no trailing newline added.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt round-trip mismatch");
  }
  if (Buffer.byteLength(written, "utf8") !== line.length) {
    throw new Error(
      `entry.txt byte length mismatch: expected ${line.length}, got ${Buffer.byteLength(written, "utf8")}`,
    );
  }
  if (written.endsWith("\n")) {
    throw new Error("entry.txt must not end with a trailing newline");
  }
  console.log("round-trip verified: 72 bytes, no trailing newline");
  console.log(`wrote ${line.length} characters, ${words} words to /output/entry.txt`);
}

main();
