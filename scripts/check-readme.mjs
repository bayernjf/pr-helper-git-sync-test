import { readFileSync } from 'node:fs';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const required = [
  /^# pr-helper-git sync test repo$/m,
  /^## Purpose$/m,
  /^## Safety boundaries$/m,
  /^## Fixtures$/m,
  /^## Local verification$/m,
  /^## Evidence policy$/m,
];
const missing = required.filter((pattern) => !pattern.test(readme));
if (missing.length) {
  console.error('README structure is incomplete:');
  for (const pattern of missing) console.error(`- missing ${pattern}`);
  process.exit(1);
}
if (!readme.includes('only') || !readme.includes('test repository')) {
  console.error('README must explicitly say this is only a test repository');
  process.exit(1);
}
if (!readme.includes('do not delete') || !readme.includes('test evidence')) {
  console.error('README must state that test evidence is retained and not deleted');
  process.exit(1);
}
console.log('README structure passed: purpose, boundaries, fixtures, verification and evidence policy are documented.');
