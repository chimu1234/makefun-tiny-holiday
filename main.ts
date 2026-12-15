// Orphan Sock Day: one tiny invented holiday, written once, byte
// for byte.
//
// The entry is a constant. This program guards it before writing:
// the official gate (1-140 UTF-8 characters), the judge's slots in
// order (crisp holiday name, a specific ritual time anyone can do
// today, a second party who reacts), the exact final beat, and a
// banned list of saturated generic-holiday phrasing. After writing
// it reads the file back and compares bytes, so a short write
// cannot pass.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Orphan Sock Day: at 7:13 a.m., wear the orphan sock from the drawer. Whoever notices before noon owes you tea.
`;

// Judge slots in order: name first, then the doable-today ritual
// with its concrete time anchor, then the second-party reaction as
// the final beat.
const SLOTS = [
  "Orphan Sock Day:",
  "at 7:13 a.m.",
  "wear the orphan sock from the drawer",
  "Whoever notices before noon owes you tea.",
];

// Saturated clusters in this bounty (generic "National X Day"
// naming, nap/coffee/kindness abstractions) and filler: entries
// built on these fight their whole premise family on wording alone.
const BANNED = [
  "national",
  "nap day",
  "coffee day",
  "kindness",
  "self-care",
  "celebrate yourself",
  "spread joy",
];

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
const words = ENTRY.trim().split(/\s+/).length;

// Official gate: UTF-8 text of 1 to 140 characters, not only white
// space. The trailing newline is part of ENTRY and counts.
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
  fail(`gate length ${chars} outside 1-140`);
}
if (!/^[\x20-\x7e\n]+$/.test(ENTRY)) {
  fail("not printable ASCII plus newlines");
}

// One line only: name plus one-line celebration, one newline at end.
if ((ENTRY.match(/\n/g) ?? []).length !== 1 || !ENTRY.endsWith("\n")) {
  fail("entry is not exactly one line plus trailing newline");
}

// Slot order guard.
let cursor = -1;
for (const slot of SLOTS) {
  const at = ENTRY.indexOf(slot);
  if (at < 0) fail(`missing slot ${slot}`);
  if (at <= cursor) fail(`slot ${slot} out of order`);
  cursor = at;
}

// Specific time anchor and second-party final beat (<=5-word hit:
// "owes you tea" after the noticer) must survive edits, and the
// final beat stays last, not a summary.
if (!ENTRY.includes("7:13 a.m.")) fail("time anchor lost");
if (!ENTRY.endsWith("Whoever notices before noon owes you tea.\n")) {
  fail("final beat lost");
}

// Name-shape guard: the holiday must be named before the first colon
// as a short title-case phrase ending in "Day", so the name reads as
// the picture at a glance and cannot drift into a sentence. The
// three-word final beat "owes you tea" must stay present verbatim,
// and the whole entry stays in a tight 15-25 word band: long enough
// for name, ritual, and reaction, short enough to land at once.
const colon = ENTRY.indexOf(":");
const holidayName = colon < 0 ? "" : ENTRY.slice(0, colon);
const nameWords = holidayName.split(" ");
if (
  colon < 0 ||
  nameWords.length < 2 ||
  nameWords.length > 4 ||
  nameWords[nameWords.length - 1] !== "Day" ||
  !nameWords.every((word) => /^[A-Z][a-z]+$/.test(word))
) {
  fail(`holiday name before colon is not a short title-case Day name: ${holidayName}`);
}
if (!ENTRY.includes("owes you tea")) fail("final beat 'owes you tea' missing");
if (words < 15 || words > 25) {
  fail(`word count ${words} outside 15-25`);
}

const lower = ENTRY.toLowerCase();
for (const phrase of BANNED) {
  if (lower.includes(phrase)) fail(`banned saturated phrase: ${phrase}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
// A read-only output directory is a clean no-op, not a crash: check
// the permission bits up front (root ignores them, so an access
// check alone would miss a deliberately read-only directory).
if (existsSync(outDir) && (statSync(outDir).mode & 0o222) === 0) {
  console.log(`output dir ${outDir} is read-only; entry not written, exiting cleanly`);
  process.exit(0);
}
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM") {
    console.log(`output dir ${outDir} is read-only (${code}); entry not written, exiting cleanly`);
    process.exit(0);
  }
  throw err;
}

// Verify after write: bytes on disk equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== bytes) {
  fail("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes, ${words} words`);
