// Revised v2: deadpan log timestamp, the wrapped socks as evidence
// of service, and "promoted myself" gives the robot its flicker
// of guilt-free logic before the guest-of-honour landing.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 160;

const entry =
  "The pie was logged 'for guests' at 06:12; having vacuumed under the tree at 3 a.m. and wrapped everyone's socks, I promoted myself to guest of honour.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
