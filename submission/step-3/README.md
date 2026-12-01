# Здача кроку III (01.12.2026, 23:59, Moodle)

Що завантажити (одна уповноважена особа від групи):

| Файл | Що це |
|---|---|
| `MIL600-krok-3-metryky-dashbord.pdf` | Відповіді на п’ять питань: які дані (три шари метрик), для чого (рішення на кожній метриці), для кого, джерело даних, як показуємо (знімки трьох видів дашборду), обмеження, примітка про ШІ |
| `dashboard.html` | Інтерактивний макет дашборду: відкрити в браузері, без встановлення. Перемикач видів угорі, кнопка «Таблиця», підказки при наведенні, темна тема за налаштуванням системи |

Дані на макеті вигадані (умовний пілот 16 тижнів), крім частки скарг Військовому омбудсману за травень–жовтень 2026.

Перегенерація з кореня репозиторію:

```sh
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/shoot-dashboard.mjs
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/render-step-3.mjs
```
