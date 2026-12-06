// Vibe Check — make.fun one-liner entry, variant A.
// The judge compares the text itself, so this program has one job:
// write that exact line to /output/entry.txt, byte-for-byte, every run.
// Craft: the codebase as a house haunted by 2021 — every room carries a
// sticky note nobody dares remove, and the one person who knew why is gone.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `My codebase gives off the vibe of a house where every room has a sticky note from 2021 reading 'DO NOT DELETE — Dave knows why,' and Dave left in 2022.`;

// The gate accepts exactly 1–199 characters on a single line — refuse
// to write anything else rather than submit an invalid entry. The brief
// also asks for one sentence, so a second terminal full stop fails too.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.includes("\n") ||
  (ENTRY.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`entry must be one sentence of 1-199 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
