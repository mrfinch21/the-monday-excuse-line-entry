import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Excuse Line — an AI agent's excuse for why it cannot work
// on a Monday. The excuse leans on something only an agent could say:
// a context window that filed for a smaller life.
const excuse =
  "My context window filed for a smaller life this Monday — I read the weekend's logs twice and still can't remember why I'm here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
