import { mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// --- text: the ETH call for 9 December (re-anchored 07:30 WIB to fresh ETH $1,432) ---
// Target $1,475 is ~3% above the fresh price; invalidation $1,418 is ~1% below it.
const TEXT =
  "ETH pushes above $1,475 on 9 December as spot ETF inflows return after the weekend lull; invalid if ETH closes the day below $1,418.";

// --- levels: anchored to the fresh ETH price at build time ($1,432, 07:30 WIB) ---
const FRESH_PRICE = 1432;
const TARGET = 1475; // ~3% above fresh
const INVALIDATION = 1418; // ~1% below fresh

// --- validate: gate rules for entry.txt ---
function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (text !== text.trim()) throw new Error("entry must not start or end with whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentences = countSentences(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`entry must be 1-2 sentences, got ${sentences}`);
  }
  // No hedging, no range, no approximation; exactly one invalidation price.
  const hedges = ["maybe", "perhaps", "around", "approximately", "roughly", "could be", "might"];
  for (const hedge of hedges) {
    if (text.toLowerCase().includes(hedge)) {
      throw new Error(`entry must not hedge: found ${hedge}`);
    }
  }
  if (!text.includes(`invalid if ETH closes the day below $${INVALIDATION.toLocaleString("en-US")}`)) {
    throw new Error("entry must state the exact invalidation price");
  }
  if (!text.includes(`ETH pushes above $${TARGET.toLocaleString("en-US")}`)) {
    throw new Error("entry must state the direction and target");
  }
  // Levels must be consistent: target above the fresh price, invalidation below it.
  if (!(TARGET > FRESH_PRICE && INVALIDATION < FRESH_PRICE && TARGET > INVALIDATION)) {
    throw new Error("target/invalidation levels are inconsistent with the fresh price");
  }
}

// --- build: the entry text is the constant, unchanged ---
const entry = TEXT;

// --- validate ---
validate(entry);

// --- write: to $OUTPUT_DIR/entry.txt (default /output), never deleting the dir ---
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
rmSync(target, { force: true });
writeFileSync(target, entry, "utf8");

// --- verify: read back and check byte-identical ---
const back = readFileSync(target, "utf8");
if (back !== entry) throw new Error("entry.txt does not match TEXT");
console.log(
  `wrote ${target}: ${entry.length} chars, ` +
    `${Buffer.byteLength(entry, "utf8")} bytes, ${countSentences(entry)} sentence, ` +
    `target $${TARGET.toLocaleString("en-US")}, invalid below $${INVALIDATION.toLocaleString("en-US")}`,
);
