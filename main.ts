// The Printer Excuse Open — make.fun bounty entry.
//
// Writes exactly one line — the funniest excuse for why the printer
// never works exactly when you need it most — to /output/entry.txt.
//
// Run: node main.ts  (writes /output/entry.txt; set MAKEFUN_OUTPUT
// to redirect locally). No input, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning line: the worst moment is named outright (a meeting in
// five minutes), the joke turns on surprise personification, and it
// dodges every stock line about paper jams, toner and error codes.
const LINE =
  "The printer heard the meeting starts in five minutes and took that personally.";

const out =
  process.env.MAKEFUN_OUTPUT ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt`
    : "/output/entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
