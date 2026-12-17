// Self-Incriminating Bug Lines: The Long Comedy Jam
// Bounty: u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b
// One subject line for a bug report in which the reporter is obviously
// the one at fault. Judge criteria, in order (RULES.txt verbatim):
// (1) reporter obviously to blame; (2) funny for an ordinary reader,
// situation not a tech in-joke; (3) blunder unmistakable from the line
// alone; (4) sharp, one breath, turn on the last few words; (5) concrete
// and fresh, a specific silly mistake, not a stock computer joke.
// Shape: Pola 219 — ONE read, ONE beat, no second gag, no domain
// knowledge outside the prompt. Spelled number (Pola 247 refinement:
// spelled scale numbers enriched 1.2-1.65x in excuse finals).
//
// Candidates scored against the 5 criteria (best = winner):
// A. "App keeps forgetting my Wi-Fi password - I changed it to my dog's
//    name and never told anyone, including me"
//    Strong last-words turn ("including me"), but it riffs the kit's own
//    worked example (app forgot my WiFi password) — reads as prompt echo,
//    not a fresh mistake. REJECTED.
// B. "App deleted my forty-seven-page report - I clicked 'delete all'
//    twice because the first click felt too quiet"  <-- WINNER
//    (1) Blame: reporter clicked delete-all TWICE, on purpose. (2) Any
//    reader knows a delete button; no tech knowledge needed. (3) The
//    blunder is the whole sentence. (4) One breath; the turn lands on
//    the last three words ("felt too quiet") — the reason for the second
//    click is absurd and self-incriminating. (5) Concrete: forty-seven
//    pages (spelled), delete all, twice; fresh — no stock joke.
// C. "App keeps sending my texts to my boss - I saved him as 'Mum' so
//    I wouldn't panic when he calls"
//    Good blame and turn, but needs a second of parsing (texts to Mum
//    reach the boss because the boss IS saved as Mum) — borderline
//    TWO-READ under Pola 219, and the contact-mixup is a familiar trope.
//    REJECTED.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "App deleted my forty-seven-page report - I clicked 'delete all' twice because the first click felt too quiet";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Gate self-check: 1-200 chars, single line, not whitespace-only.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars, want 1-200`);
if (back.includes("\n")) throw new Error("gate: entry must be a single line");
if (back.trim().length === 0) throw new Error("gate: entry must not be blank");
if (back !== ENTRY) throw new Error("gate: read-back mismatch");
console.log(`entry: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes - gate OK`);
