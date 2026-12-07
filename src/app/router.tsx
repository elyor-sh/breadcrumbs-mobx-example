import { createBrowserRouter } from "react-router";

import type { RouteHandle } from "@/breadcrumbs/config";
import { HomePage } from "@/pages/home";
import { NotFoundPage } from "@/pages/not-found";
import { PostPage } from "@/pages/post";
import { UserPage } from "@/pages/user";
import { UsersPage } from "@/pages/users";
import { getPost } from "@/posts/api";
import { getUser } from "@/users/api";
import { AppLayout } from "@/widgets/app-layout";

/**
 * Хлебные крошки описываются прямо в дереве роутов через `handle.breadcrumb`.
 * Цепочка крошек = цепочка совпавших роутов (router.state.matches).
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
                title: ({ params }) => `Пользователь #${params.userId}`,
                resolve: async ({ params, signal }) => {
                  const user = await getUser({
                    id: Number(params.userId),
                    signal,
                  });
                  return user.name;
                },
              },
            } satisfies RouteHandle,
            children: [
              { index: true, element: <UserPage /> },
              {
                path: "posts/:postId",
                element: <PostPage />,
                handle: {
                  breadcrumb: {
                    title: ({ params }) => `Пост #${params.postId}`,
                    resolve: async ({ params, signal }) => {
                      const post = await getPost({
                        id: Number(params.postId),
                        signal,
                      });
                      return post.title;
                    },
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
