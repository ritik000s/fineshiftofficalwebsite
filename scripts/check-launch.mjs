// Lists everything that must be settled before the site goes live. Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs';

if (!existsSync('dist/index.html')) {
  console.error('Run "npm run build" first.');
  process.exit(1);
}
const html = readFileSync('dist/index.html', 'utf8');
const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, '\n');
const problems = new Set(text.match(/\[[A-Z][^\]\n]*\]/g) ?? []);
if (html.includes('noindex')) problems.add('noindex is still on (src/layouts/Base.astro)');

if (problems.size) {
  console.error(`Not ready to launch. ${problems.size} open items:`);
  for (const item of problems) console.error(`  - ${item}`);
  process.exit(1);
}
console.log('No placeholders found. Amit still has to approve the launch.');
