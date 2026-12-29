#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const getArg = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const target = path.resolve(getArg('--target') || process.cwd());
const all = args.includes('--all');
const requested = (getArg('--components') || '').split(',').map((s) => s.trim()).filter(Boolean);
const registryPath = path.join(root, 'registry.json');
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
const items = registry.items.filter((item) => all || requested.includes(item.name));
if (!items.length) {
  console.error('No components selected. Use --all or --components a,b,c');
  process.exit(1);
}
const copy = (from, to) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  console.log(`copied ${path.relative(target, to)}`);
};
for (const item of items) {
  const itemDir = path.join(root, 'registry', 'remocn', item.name);
  if (!fs.existsSync(itemDir)) throw new Error(`Missing source directory: ${itemDir}`);
  for (const file of fs.readdirSync(itemDir)) {
    const source = path.join(itemDir, file);
    const dest = path.join(target, 'components', 'remocn', item.name, file);
    copy(source, dest);
  }
  for (const dep of item.registryDependencies || []) {
    const name = dep.replace('@remocn/', '');
    const depDir = path.join(root, 'registry', 'remocn', name);
    if (!fs.existsSync(depDir)) continue;
    const index = path.join(depDir, 'index.ts');
    if (fs.existsSync(index)) copy(index, path.join(target, 'lib', 'remocn', `${name}.ts`));
  }
}
console.log('Done. Ensure @/lib/remocn alias and Remotion dependencies are configured.');
