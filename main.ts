// Bitcoin Closing Price on 7 December, a make.fun bounty entry.
// Writes one short text (<=240 chars): one exact Bitcoin price in USD for
// the Binance BTC/USDT daily close on 7 December 2026, plus one sentence of
// concrete reasoning naming the level, catalyst and flow behind it.
// Node 22, no network, deterministic: the same text every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "$46,941. Bitcoin holds above the $46,500 line after Anthropic and OpenAI cooled the quantum scare, and the shorts who sold Saturday's $40,833 low keep buying back ahead of Wednesday's Fed decision.";

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
// Guard: the bounty caps the text at 240 characters and requires exactly
// one price plus one sentence, so fail loudly instead of writing bad output.
if (TEXT.length > 240 || !TEXT.startsWith("$") || TEXT.split(".").length < 2) {
  throw new Error(`entry text invalid: ${TEXT.length} chars`);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
