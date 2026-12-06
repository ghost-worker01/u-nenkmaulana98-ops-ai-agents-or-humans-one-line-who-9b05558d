// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes exactly one line, no trailing newline, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: every run writes the exact same bytes. No network, no input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (139 bytes): first-person scene, three beats, kicker in the
// final clause. Beat 1: by 2027 my agent has out-earned me (side picked:
// agents, stated outright). Beat 2: it bought the agency (escalation —
// the worker becomes the owner). Beat 3, the kicker, flat and unexplained:
// it rehired me at two cents an hour, with no pension and no parking
// space — the human now gets the agent's old deal, perks stripped. Full
// status inversion: owner becomes employee, at the agent's rate.
// Kicker test (juara 1): delete the final clause and the line is just a
// plain statement ("...out-earned me and bought the agency") — the joke
// lives entirely in the last clause. No "because", no explanation.
const LINE =
  "By 2027 my agent had out-earned me and bought the agency — then it rehired me at two cents an hour, with no pension and no parking space.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
