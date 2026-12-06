# Interidu — Студенты и продукты

Исходный код CRM и публичной анкеты Interidu.

## Разработка

Требуется Node.js >=22.13.0 и pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

Проект использует React, TypeScript, Vinext и Cloudflare D1. Схема базы и миграции находятся в `db/` и `drizzle/`.

## Публикация и данные

Работающий сайт: https://interidu-students.agileheart1.chatgpt.site

Этот репозиторий содержит копию исходного кода. Автоматическая синхронизация с Sites и публикация из GitHub не настроены. Изменения в GitHub сами по себе не обновляют работающий сайт.

Рабочая база данных и загруженные документы сюда не копируются. Исходники содержат начальную запись студента из `lib/initial-students.ts`; сохраняйте репозиторий приватным.

Авторизация ChatGPT и рабочая база зависят от окружения Sites. Для переноса на другой хостинг требуется отдельно настроить авторизацию, базу данных и публикацию.

Не добавляйте в Git ключи доступа, `.env`, `.dev.vars`, рабочие базы или документы клиентов.

## Публичный SEO-сайт Inter Edu (`website/`)

В папке `website/` находится **отдельный** публичный сайт Inter Edu (Astro, казахский и русский языки). Он не зависит от CRM: у него свой `package.json`, свои зависимости (npm) и своя сборка. CRM-файлы в корне репозитория он не использует и не изменяет.

| | CRM (корень) | Сайт (`website/`) |
| --- | --- | --- |
| Менеджер пакетов | pnpm 11.25.0 | npm (входит в Node.js) |
| Node.js | >=22.13.0 | >=22.13.0 |
| Установка | `pnpm install --frozen-lockfile` | `cd website && npm ci` |
| Разработка | `pnpm dev` (http://localhost:5173) | `npm run dev` (http://127.0.0.1:4321) |
| Сборка | `pnpm build` | `npm run build` → `website/dist/` |
| Проверка | `pnpm lint` | `npm test` (проверка типов + сборка + smoke-тест) |

Подробнее: [`website/README.md`](website/README.md). Описание проекта и текущий статус: [`docs/PROJE.md`](docs/PROJE.md), [`docs/DURUM.md`](docs/DURUM.md).
