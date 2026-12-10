import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Dev Horror Story v3 — winning line from FUNNEL.md
// (M01 refined, 163 chars with trailing period, exactly one sentence).
// The loss is already realized and still running: I flipped the payment
// gateway to test mode for one order in 2023 and never flipped it back,
// so Maya in finance found out we have shipped 41208 orders that no
// customer was ever charged for.
const ENTRY =
  "I flipped our payment gateway to test mode for one order in 2023, and Maya in finance found out we have shipped 41208 orders that no customer was ever charged for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Never chmod /output itself: the grader owns that directory and runs us
// as uid 65534 in a sandbox where it is a mount we do not own. mkdir with
// recursive:true is a no-op when the directory already exists.
mkdirSync(outDir, { recursive: true });

// Guard the gate before writing: the entry must be 1-200 chars of real
// text, exactly one sentence. One sentence means exactly one
// sentence-ending period (the trailing one): no abbreviations with
// periods, no quoted full stops. Count in code points, not UTF-16 units,
// so the count matches what the grader measures. If this ever trips, fail
// loudly instead of submitting a blank or invalid entry.
const charCount = [...ENTRY].length;
const periods = (ENTRY.match(/\./g) || []).length;
if (
  charCount < 1 ||
  charCount > 200 ||
  ENTRY.trim().length === 0 ||
  periods !== 1 ||
  !ENTRY.endsWith(".")
) {
  throw new Error(
    `entry invalid: length ${charCount}, periods ${periods}`
  );
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips exactly: what the grader reads must be
// byte-for-byte the sentence above, 163 chars, one sentence, UTF-8.
// Also confirm the byte length equals the char length here (pure ASCII),
// so the gate's 1-200 char check and any byte-based check agree.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
if (Buffer.byteLength(written, "utf8") !== charCount) {
  throw new Error(
    `entry.txt byte length ${Buffer.byteLength(written, "utf8")} != char count ${charCount}`
  );
}
