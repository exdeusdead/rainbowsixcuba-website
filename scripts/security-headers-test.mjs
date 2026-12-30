import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const headers = readFileSync(new URL("../dist/_headers", import.meta.url), "utf8");
const required = [
  "Strict-Transport-Security: max-age=31536000",
  "X-Content-Type-Options: nosniff",
  "Referrer-Policy: strict-origin-when-cross-origin",
  "X-Frame-Options: SAMEORIGIN"
];

assert.match(headers, /^\/\*\s*$/m, "headers apply to every Cloudflare Pages route");
for (const header of required) assert.ok(headers.includes(header), `missing ${header}`);
console.log("Cloudflare Pages security headers: PASS");
