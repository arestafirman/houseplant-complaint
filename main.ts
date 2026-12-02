import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  // One line, 16 words, 80 characters, no trailing newline: the byte count
  // is part of the tie-break, so the file is written exactly as-is.
  "Seven dry days. The monstera next door offered me her spare pot, and I said yes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
