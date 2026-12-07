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
   строка или функция от `params` — это fallback, который виден сразу.
2. Данные детали живут в сторе страницы. VM страницы привязывает к нему заголовок крошки:
   ```ts
   appendBreadcrumb(this, this.context.breadcrumbsModel, ROUTE_ID.post, () => this.post?.title);
   ```
   Это MobX-reaction: крошка обновляется вместе с данными (переименовали пост — обновилась),
   disposer снимается при unmount, последнее значение кэшируется по pathname.
   Отдельных запросов за заголовком нет. Страница может заполнить и родительскую крошку
   (пост знает автора → крошка пользователя на deep link).
3. `AppRouter` (`shared/lib/use-init-router`) держит `location` и `matches` роутера в MobX,
   `BreadcrumbsVM` собирает список крошек как computed: `titles[pathname] ?? fallback`.
4. Ссылка в крошке возвращает на страницу с последними query-параметрами
   (`AppRouter.savedSearch`), так что фильтры не теряются.
5. `document.title` обновляется по последней крошке.

Страницам ничего не нужно знать про крошки.
