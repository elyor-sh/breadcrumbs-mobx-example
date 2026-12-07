import { createBrowserRouter } from "react-router";

import { byParam, fromStore, type RouteHandle } from "@/breadcrumbs/config";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PostPage } from "@/pages/post";
import { UserPage } from "@/pages/user";
import { UsersPage } from "@/pages/users";
import { PostPageModuleContext } from "@/posts/provider/config";
import { ProfilePageModuleContext } from "@/profile/provider/config";
import { AppLayout } from "@/widgets/app-layout";

/**
 * Хлебные крошки полностью описываются в дереве роутов (`handle.breadcrumb`).
 * Динамические заголовки читаются из сторов страниц через `fromStore` —
 * страницам и их VM ничего делать не нужно, лишних запросов нет.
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
              breadcrumb: {
                fallback: ({ params }) => `Пользователь #${params.userId}`,
                from: [
                  // профиль пользователя
                  fromStore(
                    ProfilePageModuleContext,
                    (m, { params }) =>
                      byParam(m.profileModel.user, params.userId)?.name,
                  ),
                  // страница поста знает автора → работает и на deep link
                  fromStore(
                    PostPageModuleContext,
                    (m, { params }) =>
                      byParam(m.postModel.author, params.userId)?.name,
                  ),
                ],
              },
            } satisfies RouteHandle,
            children: [
              { index: true, element: <UserPage /> },
              {
                path: "posts/:postId",
                element: <PostPage />,
                handle: {
                  breadcrumb: {
                    fallback: ({ params }) => `Пост #${params.postId}`,
                    from: [
                      fromStore(
                        PostPageModuleContext,
                        (m, { params }) =>
                          byParam(m.postModel.post, params.postId)?.title,
                      ),
                    ],
                  },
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
