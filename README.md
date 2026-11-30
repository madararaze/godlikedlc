# Godlike DLC — сайт клона systemdlc.com

Next.js 16 (App Router), TypeScript, Tailwind 4, ч/б/серый дизайн, SVG-анимации интро и заголовка, HUD-фон с canvas-дымкой и перетаскиваемыми виджетами.

## Локальный запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статическая сборка в out/
```

## Деплой на GitHub Pages

1. Создай репозиторий на GitHub (можно приватный).
2. В папке проекта:

```bash
git remote add origin https://github.com/madararaze/godlikedlc.git
git add .
git commit -m "Godlike DLC: initial deploy"
git push -u origin master
```

3. В репозитории: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` сам соберёт проект и задеплоит `out/` на Pages.
5. Сайт будет доступен по адресу `https://madararaze.github.io/godlikedlc/`.

### Если используешь подпапку репозитория

Для нашего репозитория уже выставлено `NEXT_PUBLIC_BASE_PATH=/godlikedlc` в `.github/workflows/deploy.yml`. Все внутренние ссылки и ассеты получают этот префикс автоматически. Если сменишь имя репозитория — обнови это значение.

### Кастомный домен

Подключи свой домен в **Settings → Pages → Custom domain**. Файл `public/.nojekyll` уже добавлен — он отключает обработку Jekyll и сохраняет `_next/`.

## Важно

- `cacheComponents` / `partialPrefetching` отключены: эти возможности несовместимы с `output: export` (PPR cannot be enabled in export mode).
- `images.unoptimized: true` — обязательно для статического экспорта (нет сервера оптимизации изображений).
- Авторизация и действия демо-режимовые, состояние хранится в `localStorage` (`godlike_auth`, `godlike_email`, `godlike_cookie`).
