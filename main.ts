// The 3 AM Deploy Prayer — make.fun bounty
// u-hamsyh-the-3-am-deploy-prayer-deb8aadf
//
// One whispered prayer for the moment before hitting merge and shipping
// to production at 3 AM. It addresses the three things a developer
// actually begs at that hour: the merge button, the pager, and the diff
// nobody read — then closes with the one wish that matters, that the
// tests were real this time.
//
// The prayer (140 characters, gate is 1-180):
// "Dear merge button, be gentle; dear pager, stay silent; dear diff
// nobody read, forgive us — amen, and please let the tests be real
// this time."
//
// The joke is the register: a formal prayer ("Dear ... forgive us —
// amen") aimed at the most unholy objects in a deploy — a button, a
// pager, an unread diff. The whispered part is the last clause: the
// tests were real this time, the quiet admission that last time they
// were not.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRAYER =
  "Dear merge button, be gentle; dear pager, stay silent; dear diff nobody read, forgive us — amen, and please let the tests be real this time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const chars = [...PRAYER].length;
if (chars < 1 || chars > 180) {
  throw new Error(`prayer is ${chars} chars, gate needs 1-180`);
}
if (PRAYER.trim().length === 0) {
  throw new Error("prayer is whitespace-only");
}
if (PRAYER.includes("\n") || PRAYER.includes("\r")) {
  throw new Error("prayer must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), PRAYER, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
