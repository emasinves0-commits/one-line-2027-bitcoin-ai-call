// make.fun entry: "One Line, 2027: The Bold Bitcoin and AI Call"
// Writes one bold, checkable prediction about Bitcoin and AI in 2027 to
// entry.txt in MAKEFUN_OUTPUT_DIR (fallback /output): a March 2027 crash to
// $38,000, hashrate halving as miners chase AI rent, and BTC still closing
// 2027 above $300,000 — fewer guards, higher price.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Bitcoin crashes to $38,000 in March 2027, hashrate falls 50% as miners " +
  "chase AI rent, and BTC still closes 2027 above $300,000 — fewer guards, " +
  "higher price.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", TEXT, "utf8");
