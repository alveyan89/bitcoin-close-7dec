import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes December 7 at $45,724, the 38.2% Fibonacci retrace of the final leg down from $53,637 to $40,832, where the relief rally stalls.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
