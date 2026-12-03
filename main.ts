import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I paid my alarm in 9-minute snoozes; at 8:41 it refused further installments.";

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no trailing newline");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("written file does not match the intended line");
}
validate(written);

console.log(`wrote /output/entry.txt (${[...written].length} characters, one line)`);
console.log(written);
