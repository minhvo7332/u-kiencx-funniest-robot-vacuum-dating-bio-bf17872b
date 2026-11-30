// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network, no randomness.
// Why the line works: it takes a human therapy cliché ("boundary issues")
// and maps it literally onto a robot vacuum's behavior — crossing room lines
// and bumping into walls are navigation failures, reframed as devotion when
// the vacuum keeps returning to its owner's feet. The punchline ("Call it
// loyalty") rebrands a flaw as a dating virtue.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My therapist says I have boundary issues — I cross every room line, bump into every wall, and still end up back at your feet. Call it loyalty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
