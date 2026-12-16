// Builds dist/notes.json from the Markdown notes, for the Zusammen app.
// - Every page becomes { id, section, topic, title, idea, html, cards: [{ q, a }] }
// - Mermaid diagrams are rendered to SVG and embedded as images
// - "Q:" / "A:" lines under "## Flashcards" become flashcards
//
// Run from the repo root:  cd tools && npm install && cd .. && node tools/build.mjs
import { readFileSync, writeFileSync, readdirSync, statSync, mkdtempSync, existsSync, mkdirSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';

const ROOT = join(dirname(new URL(import.meta.url).pathname), '..');
const require = createRequire(join(ROOT, 'tools', 'package.json'));
const { marked } = require('marked');
const MMDC = process.env.MMDC || join(ROOT, 'tools', 'node_modules', '.bin', 'mmdc');
const SECTIONS = ['system-design', 'dsa', 'javascript', 'react', 'frontend-system-design'];
const SKIP = new Set(['README.md']);

const tmp = mkdtempSync(join(tmpdir(), 'notes-'));
writeFileSync(join(tmp, 'cfg.json'), JSON.stringify({ theme: 'neutral', htmlLabels: false, flowchart: { htmlLabels: false, useMaxWidth: false }, sequence: { useMaxWidth: false } }));
const puppeteerCfg = process.env.PUPPETEER_CFG ? ['-p', process.env.PUPPETEER_CFG] : [];

function walk(dir) {
  return readdirSync(dir).sort().flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : n.endsWith('.md') && !SKIP.has(n) ? [p] : [];
  });
}
const nice = (s) => s.replace(/^\d+-/, '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

let n = 0;
function renderSvg(code) {
  const i = join(tmp, `d${n}.mmd`); const o = join(tmp, `d${n}.svg`); n++;
  writeFileSync(i, code);
  execFileSync(MMDC, ['-i', i, '-o', o, '-c', join(tmp, 'cfg.json'), '-b', 'white', ...puppeteerCfg], { stdio: 'pipe' });
  const svg = readFileSync(o, 'utf8');
  const w = +((svg.match(/<svg[^>]*\swidth="([\d.]+)/) || [])[1] || 0);
  const vb = svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) /);
  return { svg, width: w || (vb ? +vb[1] : 0) };
}
let diagrams = 0;
function diagram(code) {
  diagrams++;
  // phones are narrow: for flowcharts, try top-to-bottom too and keep the narrower drawing
  let best = renderSvg(code);
  if (/^\s*(flowchart|graph) LR\b/m.test(code)) {
    const tb = renderSvg(code.replace(/^(\s*)(flowchart|graph) LR\b/m, '$1$2 TB'));
    if (tb.width < best.width) best = tb;
  }
  const show = Math.min(Math.round(best.width) || 360, 620); // wider than this gets scaled down, then scrolls
  return `<figure class="nt-fig${show > 380 ? ' wide' : ''}"><img alt="diagram" width="${show}" src="data:image/svg+xml;base64,${Buffer.from(best.svg).toString('base64')}"></figure>`;
}

function page(file) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const parts = rel.split('/');
  let md = readFileSync(file, 'utf8');
  const title = (md.match(/^#\s+(.+)$/m) || [, nice(parts.at(-1).replace('.md', ''))])[1].trim();
  const idea = ((md.match(/^>\s+(.+)$/m) || [])[1] || '').trim();
  // flashcards
  const cards = [];
  const fc = md.split(/^##\s+Flashcards\s*$/m);
  if (fc.length > 1) {
    const lines = fc[1].split('\n');
    for (let i = 0; i < lines.length; i++) {
      const q = lines[i].match(/^Q:\s*(.+)$/);
      if (q) { const a = (lines[i + 1] || '').match(/^A:\s*(.+)$/); if (a) cards.push({ q: q[1].trim(), a: a[1].trim() }); }
    }
    md = fc[0];
  }
  md = md.replace(/^#\s+.+$/m, '').replace(/^>\s+.+$/m, '');
  // diagrams
  const figs = [];
  md = md.replace(/```mermaid\n([\s\S]*?)```/g, (_, code) => { figs.push(diagram(code)); return `\n\nFIG${figs.length - 1}FIG\n\n`; });
  // links to other notes: keep the text, drop the link (the app has its own navigation)
  md = md.replace(/\[([^\]]+)\]\((?!https?:)[^)]*\)/g, '$1');
  let html = marked.parse(md, { gfm: true });
  html = html.replace(/<p>FIG(\d+)FIG<\/p>/g, (_, k) => figs[+k]);
  html = html.replace(/<a /g, '<a target="_blank" rel="noopener" ');
  return {
    id: rel.replace(/\.md$/, ''), section: parts[0], topic: parts.length > 2 ? nice(parts[1]) : 'General',
    title, idea, html: html.trim(), cards,
  };
}

const pages = SECTIONS.filter((s) => existsSync(join(ROOT, s))).flatMap((s) => walk(join(ROOT, s)).map(page));
const out = { v: 1, built: new Date().toISOString(), sections: SECTIONS.map((id) => ({ id, name: nice(id).replace('Dsa', 'DSA') })), pages };
mkdirSync(join(ROOT, 'dist'), { recursive: true });
writeFileSync(join(ROOT, 'dist', 'notes.json'), JSON.stringify(out));
console.log(`Built dist/notes.json: ${pages.length} pages, ${pages.reduce((a, p) => a + p.cards.length, 0)} flashcards, ${diagrams} diagrams`);
