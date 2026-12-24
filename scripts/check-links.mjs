import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceFiles = [];
const ignoredDirectories = new Set(['.git', '.bolt', 'dist', 'node_modules']);

const collectHtmlFiles = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.github') continue;
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) collectHtmlFiles(path.join(directory, entry.name));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith('.html')) sourceFiles.push(path.join(directory, entry.name));
  }
};

collectHtmlFiles(root);

const links = new Map();
const anchorPattern = /<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi;
const sameSiteHosts = new Set(['khalidbinalam.com', 'www.khalidbinalam.com', 'khalidbinalam.github.io']);
const knownBotBlockedResponses = new Set([999]);

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const match of content.matchAll(anchorPattern)) {
    const href = match[1].trim();
    if (!href.startsWith('http://') && !href.startsWith('https://')) continue;

    const parsed = new URL(href);
    if (sameSiteHosts.has(parsed.hostname)) continue;

    const locations = links.get(href) || [];
    locations.push(path.relative(root, file));
    links.set(href, locations);
  }
}

const checkLink = async (url) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'KhalidBinAlam-Link-Check/1.0'
      }
    });
    return { status: response.status, finalUrl: response.url };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  } finally {
    clearTimeout(timeout);
  }
};

const failures = [];
for (const [url, locations] of links) {
  const result = await checkLink(url);
  if (result.status === 200) {
    console.log(`OK 200 ${url}`);
    continue;
  }

  const detail = result.error || `HTTP ${result.status}`;
  if (result.status !== undefined && knownBotBlockedResponses.has(result.status)) {
    console.warn(`WARN (bot-blocked, treated as pass) HTTP ${result.status} ${url} (${locations.join(', ')})`);
    continue;
  }
  console.error(`FAIL ${detail} ${url} (${locations.join(', ')})`);
  failures.push({ url, detail, locations });
}

console.log(`\nChecked ${links.size} outbound anchor URLs across ${sourceFiles.length} HTML pages.`);

if (failures.length > 0) {
  console.error(`${failures.length} outbound URL(s) did not return HTTP 200.`);
  process.exitCode = 1;
}
