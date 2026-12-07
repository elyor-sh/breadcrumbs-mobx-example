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

1. Крошки полностью описываются в роутах через `handle.breadcrumb` (`src/app/router.tsx`):
   ```ts
   handle: {
     breadcrumb: {
       fallback: ({ params }) => `Пост #${params.postId}`,
       from: [
         fromStore(PostPageModuleContext, (m, { params }) =>
           byParam(m.postModel.post, params.postId)?.title),
       ],
     },
   } satisfies RouteHandle
   ```
   - строка / `({ params }) => string` — статичная крошка;
   - `from` — из каких сторов страниц брать заголовок (первый непустой из смонтированных).
     Тип `m` выводится из Context. `byParam` защищает от устаревших данных при смене :id.
2. Данные детали живут только в сторе страницы, VM страниц про крошки не знают.
   Провайдер страницы вместо `<Context value>` использует `<ModuleProvider context value>` —
   он регистрирует page module в observable `ModulesRegistry` (в `Globals`).
3. `AppRouter` держит `matches` в MobX, `BreadcrumbsVM` собирает крошки как computed:
   `значение из стора ?? кэш по pathname ?? fallback`. Кэш нужен, чтобы имя оставалось
   в крошке после ухода со страницы (профиль → пост).
4. Ссылка в крошке возвращает на страницу с последними query-параметрами
   (`AppRouter.savedSearch`), так что фильтры не теряются.
5. `document.title` обновляется по последней крошке.

Страницам ничего не нужно знать про крошки.
