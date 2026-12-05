// make.fun entry: "One Line, 2027: The Bold Bitcoin and AI Call"
// Writes one bold, checkable prediction about Bitcoin and AI in 2027 to
// /output/entry.txt (161 characters, gate limit 180): AI labs outbid Bitcoin
// miners for power by mid-2027, hashrate falls 30%, and BTC still closes
// 2027 above $250,000 — security spend shrinks while price soars.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "By June 30, 2027, AI labs outbid Bitcoin miners for power, hashrate falls 30%, " +
  "and BTC still closes 2027 above $250,000 — the network shrinks, the money doesn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
