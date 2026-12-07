import { createBrowserRouter } from "react-router";

import type { RouteHandle } from "@/breadcrumbs/config";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PostPage } from "@/pages/post";
import { UserPage } from "@/pages/user";
import { UsersPage } from "@/pages/users";
import { PostPageModuleContext } from "@/posts/provider/config";
import { ProfilePageModuleContext } from "@/profile/provider/config";
import { AppLayout } from "@/widgets/app-layout";

/**
 * Хлебные крошки описываются только здесь, в `handle.breadcrumb`.
 * `get(Context)` возвращает смонтированный стор страницы — заголовок берётся
 * из уже загруженных данных, без лишних запросов.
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
            path: ":userId",
            handle: {
              breadcrumb: ({ params, get }) =>
                get(ProfilePageModuleContext)?.profileModel.user?.name ??
                get(PostPageModuleContext)?.postModel.author?.name ??
                `Пользователь #${params.userId}`,
            } satisfies RouteHandle,
            children: [
              { index: true, element: <UserPage /> },
              {
                path: "posts/:postId",
                element: <PostPage />,
                handle: {
                  breadcrumb: ({ params, get }) =>
                    get(PostPageModuleContext)?.postModel.post?.title ??
                    `Пост #${params.postId}`,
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
