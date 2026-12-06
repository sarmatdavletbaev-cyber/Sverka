# СВЕРКА — единый поиск товаров

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Prisma/PostgreSQL (опционально).

## Запуск

```bash
npm install
cp .env.example .env.local     # можно оставить как есть: сайт работает на демо-данных
npm run dev                    # http://localhost:3000
npm test                       # тесты логики (Node 22.6+)
npm run typecheck              # tsc --noEmit
npm run build && npm start     # production
```

База данных нужна только для серверного избранного:

```bash
docker compose up -d
npm run db:generate && npm run db:migrate
```

Без `DATABASE_URL` приложение работает полностью, избранное хранится в `localStorage`.

## Структура

```
prisma/schema.prisma        User, Source, Product, Offer, PriceSnapshot, Favorite, SearchLog
src/app/                    страницы и API-роуты
  api/search, offers, sources, favorites
src/components/             UI (карточки, фильтры, результаты, сравнение, избранное, «рядом»)
src/lib/
  types.ts constants.ts     общие типы и справочники
  query-parser.ts           разбор запроса по правилам (НЕ AI)
  search.ts filters.ts      ранжирование, фильтры, сортировка, валидация параметров
  data/demo.ts              34 демо-предложения (isDemo, без ссылок)
  sources/                  адаптеры маркетплейсов + registry.ts
tests/                      node:test
```

## Подключение маркетплейса

1. Получите **официальный** доступ (API/партнёрская программа) и условия использования.
2. Пропишите ключи в `.env.local` (только сервер, без `NEXT_PUBLIC_`). Имена переменных — в `src/lib/sources/<name>.ts` и `.env.example`.
3. В файле адаптера добавьте `fetchOffers(ctx)`: вызов официального API → `Offer[]` (`isDemo: false`, реальные `url` и `updatedAt`, `trust: 'verified' | 'unverified'`).
4. Статус на главной сменится с «Источник пока не подключён» на «Подключён» автоматически.

Новая площадка: создайте файл рядом с `ozon.ts` и добавьте адаптер в `registry.ts`.
Не обходите защиту сайтов и ограничения доступа: адаптеры только для разрешённых способов.

## Подключение AI

Сейчас разбор запроса — правила (`query-parser.ts`). Для LLM реализуйте функцию с тем же результатом `ParsedQuery` на сервере (ключ только в env) и вызовите её в `src/lib/server.ts`.
