// Lists everything that must be settled before the site goes live. Run after `npm run build`.
// Scans every built page, not only the home page.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
if (!existsSync(join(root, 'index.html'))) {
  console.error('Run "npm run build" first.');
  process.exit(1);
}

const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) pages.push(path);
  }
};
walk(root);

const problems = new Map(); // item -> pages where it appears
const add = (item, page) => problems.set(item, [...(problems.get(item) ?? []), page]);

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '\n');
  for (const match of new Set(text.match(/\[[A-Z][^\]\n]*\]/g) ?? [])) add(match, page);
  if (html.includes('noindex')) add('noindex is still on (src/layouts/Base.astro)', page);
}

// Internal files must never reach the build output (brief C9, master prompt rule 22).
for (const name of ['fineshift-website-brief', 'website-redesign-prompt', 'website-index', 'Sales Playbook']) {
  const found = readdirSync(root, { recursive: true }).some((entry) => String(entry).includes(name));
  if (found) add(`internal file name in the build output: ${name}`, root);
}

if (problems.size) {
  console.error(`Not ready to launch. ${problems.size} open items (${pages.length} pages scanned):`);
  for (const [item, where] of problems) console.error(`  - ${item}  [${[...new Set(where)].length} page(s)]`);
  process.exit(1);
}
console.log(`No placeholders found in ${pages.length} pages. Amit still has to approve the launch.`);
