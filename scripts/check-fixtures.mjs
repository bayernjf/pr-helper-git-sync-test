import { existsSync, readFileSync } from 'node:fs';

const fixtures = [
  new URL('../remote-conflict.txt', import.meta.url),
  new URL('../remote-note.txt', import.meta.url),
];
const missing = fixtures.filter((file) => !existsSync(file));
if (missing.length) {
  console.error(`Existing sync fixtures are missing: ${missing.join(', ')}`);
  process.exit(1);
}
for (const file of fixtures) {
  if (!readFileSync(file, 'utf8').trim()) {
    console.error(`Existing sync fixture is empty: ${file.pathname}`);
    process.exit(1);
  }
}
console.log(`Fixture integrity passed (${fixtures.length} existing files retained).`);
