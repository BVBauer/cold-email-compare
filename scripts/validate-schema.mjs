#!/usr/bin/env node
/**
 * Validates FAQPage JSON-LD in dist/ (run `npm run build` first). For every built page:
 *  - all JSON-LD blocks parse as JSON;
 *  - pages with a visible FAQ section (#faq-h) emit EXACTLY ONE FAQPage whose Question/acceptedAnswer text matches the visible FAQ;
 *  - pages without a visible FAQ emit none.
 * Exits non-zero on any problem.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const unescape = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const norm = (s) => unescape(s.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();

let problems = 0, faqPages = 0;
for (const file of walk(dist)) {
  const html = readFileSync(file, 'utf8');
  const page = file.slice(dist.length).replace(/index\.html$/, '') || '/';
  const fail = (m) => { problems++; console.error(`FAIL ${page}: ${m}`); };
  const blocks = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { blocks.push(JSON.parse(m[1])); } catch (e) { fail(`invalid JSON-LD: ${e.message}`); }
  }
  const faqBlocks = blocks.filter((b) => b['@type'] === 'FAQPage');
  const section = html.match(/<section[^>]*aria-labelledby="faq-h"[\s\S]*?<\/section>/);
  if (!section) { if (faqBlocks.length) fail('FAQPage present but no visible FAQ section'); continue; }
  faqPages++;
  if (faqBlocks.length !== 1) { fail(`expected exactly 1 FAQPage, found ${faqBlocks.length}`); continue; }
  const f = faqBlocks[0];
  if (f['@context'] !== 'https://schema.org') fail('FAQPage missing schema.org @context');
  const qs = f.mainEntity;
  if (!Array.isArray(qs) || !qs.length) { fail('FAQPage mainEntity empty'); continue; }
  const visible = [...section[0].matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [norm(m[1]), norm(m[2])]);
  if (visible.length !== qs.length) fail(`${visible.length} visible Q&As vs ${qs.length} in schema`);
  qs.forEach((q, i) => {
    if (q['@type'] !== 'Question' || !q.name || q.acceptedAnswer?.['@type'] !== 'Answer' || !q.acceptedAnswer?.text) fail(`Q${i + 1} malformed`);
    else if (visible[i] && (visible[i][0] !== q.name.trim() || visible[i][1] !== q.acceptedAnswer.text.replace(/\s+/g, ' ').trim())) fail(`Q${i + 1} visible text differs from schema`);
  });
  console.log(`ok   ${page} — 1 FAQPage, ${qs.length} questions match visible text`);
}
console.log(problems ? `\n${problems} problem(s)` : `\nAll good: ${faqPages} page(s) with FAQ, each with exactly one valid FAQPage block.`);
process.exit(problems ? 1 : 0);
