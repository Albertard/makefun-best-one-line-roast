import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "An AI agent is just a cron job that learned to say 'on it' and charge by the token.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function gate(entry: string): void {
  const chars = [...entry];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
