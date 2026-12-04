// The Headline From Crypto's Last Day — run252.
// One line only: a newspaper headline from crypto's last day.
// The program writes the chosen headline to /output/entry.txt.
// Obituary voice: crypto's last day, reported like a real death notice.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADLINE =
  "CRYPTO DIES PEACEFULLY IN ITS SLEEP, SURROUNDED BY LOVED ONES WHO HAD ALREADY SOLD";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HEADLINE, "utf8");
