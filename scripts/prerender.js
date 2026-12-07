// Bakes the rendered app into dist/index.html. Runs after `vite build` and the SSR build.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { render } = await import(`${root}dist-ssr/entry-server.js`);

const file = `${root}dist/index.html`;
const html = readFileSync(file, "utf8");
const marker = "<!--app-html-->";
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);

writeFileSync(file, html.replace(marker, render()));
rmSync(`${root}dist-ssr`, { recursive: true, force: true });
console.log("prerendered dist/index.html");
