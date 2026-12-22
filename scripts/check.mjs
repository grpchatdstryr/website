// checks the built site: dead internal links, missing alt text, anything the security policy would block,
// and leftover drafts. --strict makes leftover drafts fail, so an unfinished site can't go live.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const strict = process.argv.includes('--strict');
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const problems = [];
const drafts = new Set();

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!existsSync(join(dist, url.endsWith('/') ? `${url}index.html` : url))) problems.push(`${page}: dead link ${url}`);
  }
  for (const [img] of html.matchAll(/<img[^>]*>/g)) if (!/\salt(=|\s|>)/.test(img)) problems.push(`${page}: image without alt text`);
  if (/\sstyle="|<style/.test(html)) problems.push(`${page}: inline style`);
  if (/<script(?![^>]*(?:src=|ld\+json))/.test(html)) problems.push(`${page}: inline script`);
  if (/\son[a-z]+="/.test(html)) problems.push(`${page}: inline event handler`);
  for (const [, , text] of html.matchAll(/<(\w+)[^>]*data-todo[^>]*>([^<]*)/g)) drafts.add(text.trim());
}

for (const [, url] of readFileSync(join(dist, 'search-index.js'), 'utf8').matchAll(/"url":"([^"]+)"/g)) {
  if (!existsSync(join(dist, url, 'index.html'))) problems.push(`search: dead link ${url}`);
}

if (drafts.size) console.log('still to fill in:\n' + [...drafts].map((d) => `  - ${d}`).join('\n'));
if (problems.length) console.error('problems:\n' + problems.map((p) => `  - ${p}`).join('\n'));
if (problems.length || (strict && drafts.size)) process.exit(1);
console.log(`${pages.length} pages checked, no problems.`);
