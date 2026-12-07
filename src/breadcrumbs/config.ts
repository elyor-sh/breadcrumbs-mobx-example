/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Context } from "react";
import type { Params } from "react-router";

export type BreadcrumbArgs = {
  params: Params;
  pathname: string;
};

type Title = string | ((args: BreadcrumbArgs) => string);

/** Источник заголовка — стор (page module) страницы. */
export type StoreSource = {
  context: Context<any>;
  select: (module: any, args: BreadcrumbArgs) => string | null | undefined;
};

/**
 * - строка / функция от params — статичный заголовок;
 * - `{ fallback, from }` — заголовок из стора страницы. Берётся первый непустой
 *   из смонтированных сторов; последнее значение кэшируется по pathname.
 */
export type BreadcrumbConfig =
  | Title
  | {
      fallback: Title;
      from: StoreSource[];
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
};

/** Типобезопасно привязывает крошку к стору: тип module выводится из Context. */
export function fromStore<T>(
  context: Context<T | undefined>,
  select: (module: T, args: BreadcrumbArgs) => string | null | undefined,
): StoreSource {
  return { context, select };
}

/** Возвращает сущность, только если она относится к текущему param (защита от устаревших данных). */
export function byParam<T extends { id: number | string }>(
  entity: T | null | undefined,
  param: string | undefined,
): T | undefined {
  return entity && String(entity.id) === param ? entity : undefined;
}

export function getBreadcrumbConfig(
  handle: unknown,
): BreadcrumbConfig | undefined {
  if (handle && typeof handle === "object" && "breadcrumb" in handle) {
    return (handle as RouteHandle).breadcrumb;
  }
  return undefined;
}
