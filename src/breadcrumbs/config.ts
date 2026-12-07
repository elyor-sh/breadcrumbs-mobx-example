import type { Context } from "react";
import type { Params } from "react-router";

export type BreadcrumbArgs = {
  params: Params;
  pathname: string;
  /** Смонтированный стор страницы (или undefined). Реактивно. */
  get: <T>(context: Context<T | undefined>) => T | undefined;
};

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
