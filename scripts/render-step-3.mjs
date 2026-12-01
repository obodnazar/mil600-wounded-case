// Генерує PDF кроку III з submission/step-3/krok-3.html і кладе поруч макет дашборду одним файлом.
// Запуск з кореня: node scripts/shoot-dashboard.mjs && node scripts/render-step-3.mjs
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {copyFileSync} from 'node:fs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(root, 'prototype', 'package.json'));
const {chromium} = require('playwright');
const out = join(root, 'submission', 'step-3');
const browser = await chromium.launch({executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined});
const page = await browser.newPage();
await page.goto(pathToFileURL(join(out, 'krok-3.html')).href, {waitUntil: 'load'});
await page.pdf({path: join(out, 'MIL600-krok-3-metryky-dashbord.pdf'), preferCSSPageSize: true, printBackground: true});
await browser.close();
copyFileSync(join(out, 'dashboard', 'index.html'), join(out, 'dashboard.html'));
console.log('ok');
