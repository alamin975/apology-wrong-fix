import { mkdirSync, writeFileSync } from "node:fs";

const first =
  "Sorry — I fixed the bug with total confidence in a service that never had it; ";
const second =
  "the real bug is still in production, wondering why I thanked it in the commit message.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", first + second, "utf-8");
