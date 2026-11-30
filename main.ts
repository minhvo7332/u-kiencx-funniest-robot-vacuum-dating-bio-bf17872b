// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My therapist says I have boundary issues — I cross every room line, bump into every wall, and still end up back at your feet. Call it loyalty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
