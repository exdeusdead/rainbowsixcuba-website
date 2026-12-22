import { lstat, readdir, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.resolve(projectRoot, 'dist');
const backgroundRoot = path.resolve(outputRoot, 'assets', 'backgrounds');
const relative = path.relative(outputRoot, backgroundRoot);

if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
  throw new Error('Background asset path escaped the build output directory.');
}

const outputStat = await lstat(outputRoot);
const backgroundStat = await lstat(backgroundRoot);
if (!outputStat.isDirectory() || outputStat.isSymbolicLink() ||
    !backgroundStat.isDirectory() || backgroundStat.isSymbolicLink()) {
  throw new Error('Expected real build and background asset directories.');
}

const textExtensions = new Set(['.css', '.html', '.js', '.json', '.txt', '.xml']);
const referencedText = [];

async function collectText(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (directory === backgroundRoot) continue;
    const filePath = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Refusing to read a link inside ${directory}`);
    if (entry.isDirectory()) {
      await collectText(filePath);
    } else if (entry.isFile() && textExtensions.has(path.extname(entry.name).toLowerCase())) {
      referencedText.push(await readFile(filePath, 'utf8'));
    }
  }
}

await collectText(outputRoot);
const sourceText = referencedText.join('\n');
const entries = await readdir(backgroundRoot, { withFileTypes: true });
const used = [];
const unused = [];

for (const entry of entries) {
  const filePath = path.join(backgroundRoot, entry.name);
  if (entry.isSymbolicLink() || !entry.isFile()) {
    throw new Error(`Expected a regular image file in ${backgroundRoot}: ${entry.name}`);
  }
  (sourceText.includes(entry.name) ? used : unused).push({ name: entry.name, path: filePath });
}

if (used.length === 0) throw new Error('No referenced background images were found.');

let removedBytes = 0;
for (const entry of unused) {
  removedBytes += (await lstat(entry.path)).size;
  await rm(entry.path);
}

console.log(`Retained ${used.length} referenced background images; excluded ${unused.length} unused files (${removedBytes} bytes).`);
