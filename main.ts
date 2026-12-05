// make.fun entry: "One Line, 2027: The Bold Bitcoin and AI Call"
// Writes one bold, checkable prediction about Bitcoin and AI in 2027 to
// /output/entry.txt (145 characters, gate limit 180): an AI capex bust and a
// miner power-flight both land in 2027, and Bitcoin still closes the year
// above $250,000 — three falsifiable numbers, one mechanism, no hedge.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "In Q2 2027 a $50B GPU write-down cuts AI capex 25%, Bitcoin hashrate falls 20% " +
  "as miners chase AI rent, and BTC still closes 2027 above $250,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
