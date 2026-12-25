// Funniest One-Line World Prediction for 2030 — make.fun entry,
// written to entry.txt.
//
// The brief asks for ONE funny yet eerily plausible plain-text
// prediction about everyday human life in 2030: English, safe for
// work, at most 180 characters. The line is validated against
// that brief before anything is written, so a malformed entry
// can never ship.
//
// The joke escalates through two pieces of 2030 normality —
// self-driving cars, robot surgeons — then drops to the one
// opponent technology never defeats: a vending machine with
// your chips stuck behind the glass. "Final boss" frames that
// petty, universal standoff as humanity's last undefeated
// enemy, and "holding your chips hostage" gives the judge a
// concrete picture instead of an abstract claim about AI.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2030, self-driving cars and robot surgeons will be " +
  "normal, yet humanity's final boss will still be a vending " +
  "machine holding your chips hostage.";

const MAX_CHARS = 180;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be a single line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  { ok: (t) => /^[\x20-\x7E]+$/.test(t), why: "plain ASCII English text" },
  { ok: (t) => t.includes("2030"), why: "must predict 2030" },
  {
    ok: (t) => t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "must be exactly one sentence",
  },
  {
    ok: (t) => t.toLowerCase().includes("vending machine"),
    why: "the everyday-life image must stay in the line",
  },
  {
    ok: (t) => t.toLowerCase().includes("chips hostage"),
    why: "the punchline must stay in the line",
  },
  {
    ok: (t) => t.toLowerCase().includes("final boss"),
    why: "the reversal framing must stay in the line",
  },
  {
    ok: (t) => t.split(/\s+/).length <= 30,
    why: "one line should land in at most 30 words",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`world-prediction-2030 entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`world-prediction-2030: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
