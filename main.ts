// Name the Robot Band — writes one line to /output/entry.txt
// Gate: 106 chars (max 200), one line, no trailing newline.
// The band name is the joke: four robots, one drum machine, one vocalist of error messages.
// (Verified: 106 chars, gate max 200.)
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "The Rusty Bolts: four",
  "robots, one drum machine, and",
  "a lead singer who only",
  "communicates in error",
  "messages.",
];

// Join the parts with single spaces into the final line.
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
