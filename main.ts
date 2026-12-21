// Revision after running the entry: 167/180 verified, kept.
// Entry: AI stocks or Bitcoin, one line, cap 180 chars.
// Six candidates were self-ranked in candidates.md;
// the capex-versus-scarcity line won on conviction.
// It names both AI stocks and Bitcoin plainly, as the
// judge brief demands, and commits to Bitcoin outright.
// A trillion dollars of chips is the concrete cost AI
// must pay to grow; scarcity costs Bitcoin nothing.
// Treasuries queue up is the memorable end image.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Bitcoin beats AI stocks over the next 12 months: AI must buy a trillion dollars of chips to grow, Bitcoin just has to sit there being scarce while treasuries queue up.";
const CAP = 180;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
