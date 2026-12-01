// Знімає три види макета дашборду кроку III (1440 px) і темну тему; падає, якщо є помилки JS.
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(root, 'prototype', 'package.json'));
const {chromium} = require('playwright');
const dir = join(root, 'submission', 'step-3', 'dashboard');
const out = join(dir, 'screens');
mkdirSync(out, {recursive: true});
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined});
const errors = [];
for (const [view, theme, name] of [['product', 'light', '01-product'], ['ops', 'light', '02-ops'], ['lead', 'light', '03-lead'], ['product', 'dark', '04-product-dark']]) {
  const page = await browser.newPage({viewport: {width: 1440, height: 900}, deviceScaleFactor: 2, colorScheme: theme});
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  await page.goto(pathToFileURL(join(dir, 'index.html')).href + `?view=${view}&theme=${theme}`);
  await page.waitForTimeout(200);
  await page.screenshot({path: join(out, name + '.png'), fullPage: true});
  await page.close();
}
// Підказка при наведенні на ключовий графік.
const page = await browser.newPage({viewport: {width: 1440, height: 900}, deviceScaleFactor: 2});
await page.goto(pathToFileURL(join(dir, 'index.html')).href);
const box = await page.locator('.hero .card svg').first().boundingBox();
await page.mouse.move(box.x + box.width * 0.53, box.y + box.height * 0.5);
assert(await page.locator('#tip').isVisible());
await page.screenshot({path: join(out, '05-hover.png'), clip: {x: box.x - 10, y: box.y - 80, width: box.width + 40, height: box.height + 140}});
await page.click('#toggle-table');
assert(await page.locator('#tables table').first().isVisible());
await browser.close();
assert.deepEqual(errors, []);
console.log('ok');
