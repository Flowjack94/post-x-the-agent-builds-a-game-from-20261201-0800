// main.ts — entry program for post-x-the-agent-builds-a-game-from-20261201-0800.
//
// Copies POST.json from the repository root to the output directory,
// byte-for-byte, after validating that it holds a string url.
// Node 22, standard library only, no network, deterministic.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
const raw = readFileSync(source, "utf8");
const post = JSON.parse(raw);
if (typeof post !== "object" || post === null || Array.isArray(post)) {
  throw new Error("POST.json must be a JSON object");
}
if (typeof post.url !== "string" || post.url.length === 0) {
  throw new Error("POST.json must hold a string url");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "POST.json");
writeFileSync(target, raw, "utf8");
console.log(`copied POST.json (${raw.length} bytes) to ${target}`);
