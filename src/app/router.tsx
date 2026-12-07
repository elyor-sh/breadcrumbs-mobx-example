import { createBrowserRouter } from "react-router";

import type { RouteHandle } from "@/breadcrumbs/config";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PostPage } from "@/pages/post";
import { UserPage } from "@/pages/user";
import { UsersPage } from "@/pages/users";
import { ROUTE_ID } from "@/shared/constants/routes";
import { AppLayout } from "@/widgets/app-layout";

/**
 * Хлебные крошки описываются прямо в дереве роутов через `handle.breadcrumb`.
 * Цепочка крошек = цепочка совпавших роутов (router.state.matches).
 * Динамические заголовки (имя, заголовок поста) подставляет сама страница
 * из своего стора через appendBreadcrumb — без лишних запросов.
 */
export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    handle: { breadcrumb: "Главная" } satisfies RouteHandle,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "users",
        handle: { breadcrumb: "Пользователи" } satisfies RouteHandle,
        children: [
          { index: true, element: <UsersPage /> },
          {
            id: ROUTE_ID.user,
            path: ":userId",
            handle: {
              breadcrumb: ({ params }) => `Пользователь #${params.userId}`,
            } satisfies RouteHandle,
            children: [
              { index: true, element: <UserPage /> },
              {
                id: ROUTE_ID.post,
                path: "posts/:postId",
                element: <PostPage />,
                handle: {
                  breadcrumb: ({ params }) => `Пост #${params.postId}`,
                } satisfies RouteHandle,
              },
            ],
          },
        ],
      },
      {
        path: "*",
        element: <NotFoundPage />,
        handle: { breadcrumb: "Страница не найдена" } satisfies RouteHandle,
      },
    ],
  },
]);
