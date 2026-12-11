import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = new URL("../", import.meta.url);
const visualNames = [
  "hub.svg",
  "community.svg",
  "events.svg",
  "competitive.svg",
  "statistics.svg",
  "coaches.svg",
  "partners.svg",
  "collaborators.svg",
  "incoming.svg",
  "r6cuba-shield.svg"
];

async function source(relative) {
  return readFile(new URL(relative, root), "utf8");
}

test("active routes use the original visual layer", async () => {
  const app = await source("src/main.jsx");
  const hero = await source("src/components/Hero.jsx");
  const header = await source("src/components/Header.jsx");
  const index = await source("index.html");
  const legacy = await source("public/shared-i18n.js");

  assert.match(app, /const IM = assetPath\('\/visuals\/'\)/);
  assert.match(app, /community\.svg/);
  assert.match(app, /statistics\.svg/);
  assert.match(hero, /hub\.svg/);
  assert.match(header, /\/visuals\/r6cuba-shield\.svg/);
  assert.match(index, /assets\/visuals\/r6cuba-shield\.svg/);
  assert.match(legacy, /window\.R6C_IMAGES=\{[^\n]*assets\/visuals\//);
  assert.doesNotMatch(app, /v21-[a-z-]+\.webp/);
  assert.doesNotMatch(legacy, /assets\/backgrounds\/v12-/);
});

test("the primary navigation landmark is named in both supported languages", async () => {
  const header = await source("src/components/Header.jsx");

  assert.match(header, /aria-label=\{lang === "es" \? "Navegación principal" : "Primary navigation"\}/);
});

test("active SVG visual files and provenance record exist", async () => {
  for (const name of visualNames) {
    const file = join(fileURLToPath(root), "public", "assets", "visuals", name);
    await access(file);
    const svg = await readFile(file, "utf8");
    assert.match(svg, /^<svg\b/);
    assert.match(svg, /<title\b/);
    assert.match(svg, /<desc\b/);
  }

  const provenance = await source("docs/VISUAL-PROVENANCE.md");
  assert.match(provenance, /original SVG compositions/i);
  assert.match(provenance, /no third-party photographs/i);
  assert.match(provenance, /permission or license/i);
});

