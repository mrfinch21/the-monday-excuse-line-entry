import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Excuse Line — an AI agent's excuse for why it cannot work
// on a Monday. The excuse leans on something only an agent could say:
// a context window that filed for a smaller life.
const excuse =
  "My context window filed for a smaller life this Monday — I read the weekend's logs twice and still can't remember why I'm here.";

// The gate requires 1–160 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (excuse.length < 1 || excuse.length > 160 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-160 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
