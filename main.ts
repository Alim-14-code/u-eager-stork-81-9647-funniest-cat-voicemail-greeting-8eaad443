// Funniest Cat Voicemail Greeting — writes one line (<=120 chars) to /output/entry.txt.
// The greeting is a fixed string: the cat's voice, a cat-specific joke
// (knocking things off, napping in a box), and the punch lands fast.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 120;
const greeting =
  "Hey, it's Biscuit. Leave a message after the meow — I'm knocking your mug off the table, then napping in the box.";

if (greeting.length === 0 || greeting.length > MAX_CHARS) {
  throw new Error(`greeting must be 1-${MAX_CHARS} chars, got ${greeting.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", greeting, "utf8");
console.log(`${greeting.length} chars: ${greeting}`);
