// Generates the files AI agents read (https://llmstxt.org) from the site's own pages in site/:
// - site/llms.txt: what Alvuna is and its pages, linked to their Markdown copies;
// - site/llms-full.txt: all those pages in one Markdown text;
// - <page>.html.md next to each page: the page's <main> as clean Markdown (each page links it from its head);
// - site/sitemap.xml and site/robots.txt, so search engines and agents find them.
// Run from anywhere: node frontend/build-llms.mjs; --check verifies site/ matches (scripts/deploy-site.sh).
// The converter (llms/html-to-markdown.mts) is the one ShipApp's own sites use.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { htmlToMarkdown } from './llms/html-to-markdown.mts';

const checkOnly = process.argv.includes('--check');
const ROOT = fileURLToPath(new URL('../site', import.meta.url));
const HOST = 'alvuna.shipapp.pl';

const SITE = {
  name: 'Alvuna',
  summary:
    'Alvuna pokazuje dom z Home Assistanta na telewizorze: pokoje, światła, sceny, kamery i pogodę, ułożone pod pilota. Parowanie kodem, bez budowania dashboardu. Alvuna puts your Home Assistant home on the TV: rooms, lights, scenes, cameras and weather, laid out for the remote.',
  details:
    'Alvuna to produkt ShipApp (https://shipapp.pl). Każda strona ma wersję Markdown pod adresem strony z dopiskiem .md (strona główna: /index.html.md). Every page has a Markdown copy at its address + .md (home: /index.html.md).',
};

// Section, the page's file in site/ and its address (a folder's index.html is its folder).
const PAGES = [
  { section: 'Polski', file: 'index.html', path: '/' },
  { section: 'Polski', file: 'privacy.html', path: '/privacy.html', optional: true },
  { section: 'English', file: 'en/index.html', path: '/en/' },
  { section: 'English', file: 'en/privacy.html', path: '/en/privacy.html', optional: true },
];

const OTHER_SITES = [
  { url: 'https://shipapp.pl/llms.txt', label: 'ShipApp, the studio behind Alvuna' },
  { url: 'https://nix.shipapp.pl/llms.txt', label: 'NiX: a private iPhone messenger' },
];

const pages = [];
for (const page of PAGES) {
  const html = await readFile(`${ROOT}/${page.file}`, 'utf8');
  const url = `https://${HOST}${page.path}`;
  const md = htmlToMarkdown(html, url);
  pages.push({
    ...page,
    url,
    mdFile: `${ROOT}/${page.file}.md`,
    mdUrl: `https://${HOST}/${page.file}.md`,
    title: md.title,
    description: md.description,
    markdown: md.markdown,
  });
}

const outputs = new Map();
for (const p of pages) {
  outputs.set(
    p.mdFile,
    ['---', `title: ${JSON.stringify(p.title)}`, ...(p.description ? [`description: ${JSON.stringify(p.description)}`] : []), `url: ${p.url}`, '---', '', p.markdown, ''].join('\n'),
  );
}

const link = (p) => `- [${p.title}](${p.mdUrl})${p.description ? `: ${p.description}` : ''}`;
const llms = [`# ${SITE.name}`, '', `> ${SITE.summary}`, '', SITE.details];
for (const section of [...new Set(pages.map((p) => p.section))]) {
  llms.push('', `## ${section}`, '', ...pages.filter((p) => p.section === section && !p.optional).map(link));
}
llms.push('', '## Inne serwisy ShipApp', '', ...OTHER_SITES.map((s) => `- [${s.label}](${s.url})`));
llms.push('', '## Optional', '', ...pages.filter((p) => p.optional).map(link));
outputs.set(`${ROOT}/llms.txt`, `${llms.join('\n')}\n`);

outputs.set(
  `${ROOT}/llms-full.txt`,
  [`# ${SITE.name}\n\n> ${SITE.summary}\n`, ...pages.map((p) => ['---', '', `Adres: ${p.url}`, '', p.markdown, ''].join('\n'))].join('\n'),
);

outputs.set(
  `${ROOT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${p.url}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
outputs.set(`${ROOT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: https://${HOST}/sitemap.xml\n`);

let stale = 0;
for (const [file, body] of outputs) {
  if (checkOnly) {
    const current = await readFile(file, 'utf8').catch(() => null);
    if (current !== body) {
      console.error(`${file.slice(ROOT.length - 4)} is out of date: run node frontend/build-llms.mjs`);
      stale++;
    }
  } else {
    await writeFile(file, body);
  }
}
if (stale) process.exit(1);
console.log(checkOnly ? `llms files up to date (${outputs.size})` : `Wrote ${outputs.size} files to site/`);
