import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const dist = resolve('dist');

if (!existsSync(dist)) {
  console.error('dist/ not found. Run `bun run build` first.');
  process.exit(1);
}

const htmlFiles = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (full.endsWith('.html')) htmlFiles.push(full);
  }
};
walk(dist);

const idCache = new Map();
const idsOf = (file) => {
  if (!idCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};

const resolveTarget = (pathname) => {
  const clean = pathname.replace(/^\/+/, '');
  const candidates = clean === '' ? ['index.html'] : [clean, join(clean, 'index.html'), `${clean}.html`];
  for (const candidate of candidates) {
    const file = join(dist, candidate);
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
};

const errors = [];
const checked = new Set();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const pagePath = '/' + relative(dist, file).split(sep).join('/');

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = match[1];
    if (
      !raw ||
      raw === '#' ||
      raw.startsWith('//') ||
      /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(raw)
    ) {
      continue;
    }

    const hashIndex = raw.indexOf('#');
    const hash = hashIndex >= 0 ? raw.slice(hashIndex + 1) : '';
    const pathPart = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw;
    const pathOnly = pathPart.split('?')[0];

    let targetFile;
    if (!pathOnly) {
      targetFile = file;
    } else if (pathOnly.startsWith('/')) {
      targetFile = resolveTarget(pathOnly);
    } else {
      const rel = resolve(dirname(file), pathOnly);
      const relClean = rel.split('?')[0];
      targetFile = existsSync(relClean) && statSync(relClean).isFile() ? relClean : resolveTarget(pathOnly);
    }

    if (!targetFile) {
      errors.push(`${pagePath}: missing ${raw}`);
      continue;
    }

    if (hash && targetFile.endsWith('.html') && !idsOf(targetFile).has(hash)) {
      errors.push(
        `${pagePath}: missing anchor ${raw} (no id="${hash}" in ${relative(dist, targetFile)})`,
      );
    }

    checked.add(raw);
  }
}

const sitemap = join(dist, 'sitemap-0.xml');
if (existsSync(sitemap)) {
  const xml = readFileSync(sitemap, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(match[1]);
    if (!resolveTarget(url.pathname)) errors.push(`sitemap: missing ${url.pathname}`);
  }
}

if (errors.length) {
  console.error(`Broken internal links (${errors.length}):\n${errors.join('\n')}`);
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} pages, ${checked.size} internal links: OK`);
