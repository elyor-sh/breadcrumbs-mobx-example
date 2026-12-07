import type { Params } from "react-router";

export type BreadcrumbArgs = {
  params: Params;
  pathname: string;
};

/**
 * Fallback-заголовок крошки. Показывается сразу и до тех пор,
 * пока страница не подставит реальный заголовок из своего стора (appendBreadcrumb).
 */
export type BreadcrumbConfig = string | ((args: BreadcrumbArgs) => string);

/** Тип для `handle` роутов react-router */
export type RouteHandle = {
  breadcrumb?: BreadcrumbConfig;
};

export type BreadcrumbItem = {
  id: string;
  title: string;
  to: string;
  current: boolean;
};

export function getBreadcrumbConfig(
  handle: unknown,
): BreadcrumbConfig | undefined {
  if (handle && typeof handle === "object" && "breadcrumb" in handle) {
    return (handle as RouteHandle).breadcrumb;
  }
  return undefined;
}
