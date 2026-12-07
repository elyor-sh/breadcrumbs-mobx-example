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

1. Крошки описываются только в роутах, в `handle.breadcrumb` (`src/app/router.tsx`) — строка или функция:
   ```ts
   handle: {
     breadcrumb: ({ params, get }) =>
       get(PostPageModuleContext)?.postModel.post?.title ?? `Пост #${params.postId}`,
   } satisfies RouteHandle
   ```
   `get(Context)` возвращает смонтированный стор страницы (типизирован по Context) или `undefined`.
   Можно читать несколько сторов через `??` (см. роут `:userId`: профиль или автор поста).
2. Данные детали живут только в сторе страницы. Страницы, провайдеры и VM про крошки не знают:
   `createUseStore` сам регистрирует стор в observable `storeRegistry`, пока он смонтирован.
3. `AppRouter` держит `matches` в MobX, `BreadcrumbsVM` собирает крошки как computed —
   заголовок обновляется сам, когда меняются данные в сторе.
4. Ссылка в крошке возвращает на страницу с последними query-параметрами
   (`AppRouter.savedSearch`), так что фильтры не теряются.
5. `document.title` обновляется по последней крошке.

Страницам ничего не нужно знать про крошки.
