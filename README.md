# Breadcrumbs demo — React Router + MobX (MVVM)

Маленькое приложение, которое показывает хлебные крошки в нашем подходе: React + TS + react-router + MobX.
Названия сущностей (`createEffect`, `makeViewModel`, `createUseStore`, `appendAutoRun`, `Globals`, `*PageModule`, `*VM`) взяты из next-mobx-example.

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm typecheck
```

## Страницы

| URL | Крошки |
| --- | --- |
| `/` | Главная |
| `/users?q=…` | Главная / Пользователи |
| `/users/:userId` | … / Пользователи / **имя пользователя** |
| `/users/:userId/posts/:postId` | … / имя пользователя / **заголовок поста** |

## Как это устроено

1. Крошки объявляются прямо в роутах через `handle.breadcrumb` (`src/app/router.tsx`):
   - строка: `handle: { breadcrumb: "Пользователи" }`;
   - `title`: синхронный заголовок, который показывается сразу (может зависеть от `params`);
   - `resolve`: асинхронный заголовок (например, имя из API). Результат кэшируется по pathname.
2. `AppRouter` (`shared/lib/use-init-router`) держит `location` и `matches` роутера в MobX.
3. `BreadcrumbsVM` (`breadcrumbs/view-model`) собирает список крошек как computed из `matches`.
   `resolveTitles` — это `createEffect`: предыдущий запрос отменяется при навигации.
4. Ссылка в крошке возвращает на страницу с последними query-параметрами
   (`AppRouter.savedSearch`), так что фильтры не теряются.
5. `document.title` обновляется по последней крошке.

Страницам ничего не нужно знать про крошки.
