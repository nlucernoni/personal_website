import puppeteer from 'puppeteer';
import { existsSync, mkdirSync, readdirSync } from 'fs';
import { join } from 'path/posix';
import path from 'path';
import { fileURLToPath } from 'url';

const DIR  = path.join(path.dirname(fileURLToPath(import.meta.url)), 'temporary screenshots');
const url  = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] ? `-${process.argv[3]}` : '';

if (!existsSync(DIR)) mkdirSync(DIR, { recursive: true });

const existing = readdirSync(DIR).filter(f => f.endsWith('.png'));
const next = existing.length + 1;
const file = path.join(DIR, `screenshot-${next}${label}.png`);

const browser = await puppeteer.launch({ headless: 'new' });
const page    = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0' });
await page.screenshot({ path: file, fullPage: false });
await browser.close();

console.log(`Saved: ${file}`);
