import { Link } from "react-router";

import { PageTitle } from "@/shared/ui/state";

const ROUTE_EXAMPLE = `// router.tsx — крошка описывается одной функцией в конфиге роута
{
  path: "posts/:postId",
  element: <PostPage />,
  handle: {
    breadcrumb: ({ params, get }) =>
      get(PostPageModuleContext)?.postModel.post?.title ??
      \`Пост #\${params.postId}\`,
  } satisfies RouteHandle,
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
          Динамические заголовки читаются из стора страницы через{" "}
          <code>get(Context)</code> прямо в конфиге роута — страницы и VM про крошки
          не знают, лишних запросов нет.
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
