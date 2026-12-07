import { Link } from "react-router";

import { PageTitle } from "@/shared/ui/state";

const ROUTE_EXAMPLE = `// router.tsx — роут объявляет крошку и fallback-заголовок
{
  id: ROUTE_ID.post,
  path: "posts/:postId",
  element: <PostPage />,
  handle: {
    breadcrumb: ({ params }) => \`Пост #\${params.postId}\`,
  } satisfies RouteHandle,
}

// posts/view-model — страница подставляет заголовок из СВОЕГО стора
afterMount() {
  appendAutoRun(this, () => this.loadPost({ postId: this.postId }));
  appendBreadcrumb(this, this.context.breadcrumbsModel,
    ROUTE_ID.post, () => this.post?.title);
}`;

const links = [
  { to: "/users", label: "Список пользователей" },
  { to: "/users?q=cl", label: "Список с фильтром ?q=cl" },
  { to: "/users/1", label: "Профиль пользователя #1" },
  { to: "/users/3/posts/21", label: "Глубокая ссылка: пост #21" },
];

export const HomePage = () => {
  return (
    <>
      <PageTitle>Хлебные крошки на react-router + MobX</PageTitle>
      <ul className="mb-6 list-disc space-y-1 pl-5 text-sm text-slate-700">
        <li>
          Крошки объявляются в дереве роутов через <code>handle.breadcrumb</code>
          — компонентам страниц ничего делать не нужно.
        </li>
        <li>
          <code>AppRouter</code> держит <code>matches</code> в MobX,{" "}
          <code>BreadcrumbsVM</code> строит из них список (computed).
        </li>
        <li>
          Динамические заголовки (имя, заголовок поста) берутся из стора
          страницы через <code>appendBreadcrumb</code> — без лишних запросов;
          кэшируются по pathname и живут дальше после ухода со страницы.
        </li>
        <li>
          Крошка возвращает на страницу с теми же query-параметрами (фильтры
          не теряются).
        </li>
      </ul>

      <div className="mb-6 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-slate-400"
          >
            {link.label}
            <div className="text-xs text-slate-400">{link.to}</div>
          </Link>
        ))}
      </div>

      <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
        {ROUTE_EXAMPLE}
      </pre>
    </>
  );
};
