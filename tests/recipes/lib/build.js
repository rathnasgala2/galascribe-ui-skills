// Reads recipe code straight out of the markdown files and assembles one page per recipe.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, '..');
export const REFS = path.resolve(ROOT, '../../galascribe-showpiece-effects/skills/showpiece-effects/references');
export const PAGES = path.join(ROOT, 'generated-pages');

const cache = new Map();

// Splits a markdown file into a preamble and sections (one per "## " heading).
// Each part keeps its fenced blocks as { lang, code } in order.
function parse(file) {
  if (cache.has(file)) return cache.get(file);
  const lines = fs.readFileSync(path.join(REFS, file), 'utf8').split('\n');
  const parts = [{ heading: '', blocks: [] }];
  let open = null;
  for (const line of lines) {
    if (open) {
      if (line.startsWith('```')) { parts.at(-1).blocks.push({ lang: open.lang, code: open.lines.join('\n') }); open = null; }
      else open.lines.push(line);
      continue;
    }
    const fence = /^```(\w*)\s*$/.exec(line);
    if (fence) { open = { lang: fence[1], lines: [] }; continue; }
    if (line.startsWith('## ')) parts.push({ heading: line.slice(3).trim(), blocks: [] });
  }
  if (open) throw new Error('Unclosed code fence in ' + file);
  cache.set(file, parts);
  return parts;
}

// Returns the blocks of the section whose heading starts with `prefix`, grouped by language.
export function section(file, prefix) {
  const parts = parse(file);
  const hit = parts.filter(p => p.heading.startsWith(prefix));
  if (hit.length !== 1) throw new Error(`Heading "${prefix}" matched ${hit.length} sections in ${file}`);
  const out = { html: [], css: [], js: [] };
  for (const b of hit[0].blocks) {
    if (!out[b.lang]) throw new Error(`Untagged or unknown fence "${b.lang}" under "${prefix}" in ${file}`);
    out[b.lang].push(b.code);
  }
  return out;
}

export function preamble(file) {
  return parse(file)[0].blocks.filter(b => b.lang === 'js').map(b => b.code);
}

const BASE_CSS = `
body { margin: 0; font: 16px/1.5 system-ui, sans-serif; color: #111; background: #fff; }
.sp { height: 120vh; }
img { max-width: 100%; }
`;

// Builds the page for one registry entry. `opts.script === false` leaves out the recipe JS.
// `opts.rewrite` is a list of [from, to] string swaps applied to CSS and JS, used to
// simulate a browser that lacks a feature.
export function buildPage(entry, opts = {}) {
  const sec = entry.blocks ? entry.blocks(section) : section(entry.file, entry.heading);
  const needs = (entry.needs || []).map(n => n.blocks(section).js.join('\n'));
  let css = [BASE_CSS, entry.css || '', ...sec.css].join('\n');
  let js = [
    ...(entry.noPreamble ? [] : preamble(entry.file)),
    ...needs,
    ...sec.js,
    entry.js || ''
  ].join('\n');
  for (const [from, to] of opts.rewrite || []) {
    css = css.split(from).join(to);
    js = js.split(from).join(to);
  }
  const body = (entry.before || '') + sec.html.join('\n') + (entry.after || '');
  const script = opts.script === false ? '' : `<script>\n${js}\n</script>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${entry.id}</title>${entry.head || ''}
<style>${css}</style></head>
<body>${body}
<div class="sp" aria-hidden="true"></div>
${script}
</body></html>`;
}
