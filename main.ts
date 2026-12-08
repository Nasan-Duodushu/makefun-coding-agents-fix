// One sentence that fixes coding agents.
// Craft: the winning failure mode is the invented fix — an agent that
// cannot reproduce a bug still writes a patch for it, and the patch
// ships. The line is a stop rule, not advice: it names the trigger
// (cannot reproduce), the required behaviour (say so and stop), and
// the forbidden behaviour (inventing a fix for an unseen bug), so a
// working engineer can paste it into CLAUDE.md unchanged and the
// agent's next turn changes. Stormed 10 candidates; the verification
// loop and "run the tests" lines were the brief's own examples, so
// the field will reuse them — the reproduce-or-stop rule is the
// fresher loop-closer.
import { mkdir, writeFile } from "node:fs/promises";

const TRIGGER = "If you cannot reproduce the bug";
const ORDER = "say so and stop";
const BAN = "do not invent a fix for a bug you never saw";

function buildLine(): string {
  // Two clauses: the trigger + order, then the ban. A semicolon keeps
  // it one sentence while the second clause lands as the punchline.
  return `${TRIGGER}, ${ORDER}; ${BAN}.`;
}

function guard(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim() !== line || line.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding space");
  }
  if (!line.includes("reproduce") || !line.includes("stop")) {
    throw new Error("entry must name both the trigger and the stop");
  }
  if (!line.includes("do not invent")) {
    // The ban is the point of the line: without it the sentence is
    // only a status report ("say so") and the agent still patches.
    throw new Error("entry must forbid inventing the unseen fix");
  }
  if ((line.match(/\./g) || []).length !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
}

async function main(): Promise<void> {
  const line = buildLine();
  guard(line);
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", line, "utf8");
  console.log(line);
}

await main();
