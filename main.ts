import { mkdirSync, writeFileSync } from "node:fs";

// Entry: "One Leaf a Day" — 17 words, 82 bytes, no trailing newline.
// The plant is not begging for water; it is billing the owner, one leaf a day.
const ENTRY =
  "Seven days, no water. You owe me one leaf a day, and today's leaf is already gone.";

if (Buffer.byteLength(ENTRY, "utf8") !== 82) {
  throw new Error("entry must be exactly 82 bytes");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
