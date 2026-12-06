// One Line, No Mercy: Roast Your Wi-Fi — REMAKE entry program (Node 22, stdlib only).
// Gate: one line of UTF-8 text, 1-180 characters, not only whitespace.
// Emits one roast line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// then checks the competition gate and verifies the file round-trip.
// Deterministic: the same line, byte for byte, on every run.
// Remake angle (different from the original boss-unmute/ex-ghost line):
// the network serves the thieving neighbor flawlessly and treats the
// paying owner, mid rent payment, as the intruder.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi streams flawlessly for the neighbor stealing it through the wall, then buffers my rent payment like I am the intruder in my own flat.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");

writeFileSync(targetFile, LINE, "utf8");

const back = readFileSync(targetFile, "utf8");
const bytes = Buffer.byteLength(back, "utf8");

if (back.length < 1 || back.length > 180) {
  throw new Error(`length check failed: ${back.length} chars, need 1-180`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("single-line check failed: newline found");
}
if (back.trim().length === 0) {
  throw new Error("content check failed: only whitespace");
}
if (back !== LINE) {
  throw new Error("round-trip check failed: file content differs");
}
console.log(`ok ${back.length} chars ${bytes} bytes: ${back}`);
