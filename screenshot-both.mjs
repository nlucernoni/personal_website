import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync, mkdirSync, readdirSync } from 'fs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'temporary screenshots');
if (!existsSync(DIR)) mkdirSync(DIR, { recursive: true });

const next = readdirSync(DIR).filter(f => f.endsWith('.png')).length + 1;

const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
const proPath = path.join(DIR, `screenshot-${next}-pro-full.png`);
await page.screenshot({ path: proPath, fullPage: true });
console.log(`Saved: ${proPath}`);

// Switch to Trail Runner mode via URL param
await page.goto('http://localhost:3000?tab=run', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 600));

const runPath = path.join(DIR, `screenshot-${next + 1}-run-full.png`);
await page.screenshot({ path: runPath, fullPage: true });
console.log(`Saved: ${runPath}`);

await browser.close();
