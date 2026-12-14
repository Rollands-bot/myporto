// Writes the server-rendered App into dist/index.html so crawlers that don't run
// JavaScript (Bing, LinkedIn, AI crawlers) see the content. main.jsx hydrates it.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ssrEntry = resolve('dist-ssr/entry-server.js');
const { render } = await import(pathToFileURL(ssrEntry).href);

const indexPath = resolve('dist/index.html');
const template = await readFile(indexPath, 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);

await writeFile(indexPath, template.replace(marker, `<div id="root">${render()}</div>`));
await rm(resolve('dist-ssr'), { recursive: true, force: true });
console.log('prerender: dist/index.html written');
