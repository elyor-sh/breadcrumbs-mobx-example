/** id роутов, к которым страницы привязывают заголовки крошек */
export const ROUTE_ID = {
  user: "user",
  post: "post",
} as const;

export type RouteId = (typeof ROUTE_ID)[keyof typeof ROUTE_ID];
