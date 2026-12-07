import type { Params } from "react-router";

export type BreadcrumbArgs = {
  params: Params;
  pathname: string;
};

/**
 * - строка — статичный заголовок;
 * - `title` — синхронный (fallback) заголовок, может зависеть от params;
 * - `resolve` — асинхронный заголовок (например имя пользователя из API).
 *   Результат кэшируется по pathname в BreadcrumbsModel.
 */
export type BreadcrumbConfig =
  | string
  | {
      title: string | ((args: BreadcrumbArgs) => string);
      resolve?: (
        args: BreadcrumbArgs & { signal: AbortSignal },
      ) => Promise<string>;
    };

/** Тип для `handle` роутов react-router */
export type RouteHandle = {
  breadcrumb?: BreadcrumbConfig;
};

export type BreadcrumbItem = {
  id: string;
  title: string;
  to: string;
  current: boolean;
  resolving: boolean;
};

export function getBreadcrumbConfig(
  handle: unknown,
): BreadcrumbConfig | undefined {
  if (handle && typeof handle === "object" && "breadcrumb" in handle) {
    return (handle as RouteHandle).breadcrumb;
  }
  return undefined;
}
