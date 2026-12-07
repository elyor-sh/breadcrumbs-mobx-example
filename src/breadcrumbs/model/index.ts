import { comparer, makeAutoObservable, reaction } from "mobx";

import type { RouteId } from "@/shared/constants/routes";
import type { AppRouter } from "@/shared/lib/use-init-router";

export class BreadcrumbsModel {
  /** Заголовки, подставленные страницами: pathname -> title */
  titles: Record<string, string> = {};

  constructor(public readonly appRouter: AppRouter) {
    makeAutoObservable(this, { appRouter: false }, { autoBind: true });
  }

  setTitle(pathname: string, title: string) {
    this.titles[pathname] = title;
  }

  /**
   * Привязывает заголовок крошки роута `routeId` к данным из стора страницы.
   * Пока страница смонтирована — крошка обновляется вместе с данными.
   * После unmount последнее значение остаётся в кэше по pathname.
   */
  bindTitle(routeId: RouteId, getTitle: () => string | null | undefined) {
    return reaction(
      () => {
        const match = this.appRouter.matches.find(
          (m) => m.route.id === routeId,
        );
        const title = getTitle();
        return match && title ? { pathname: match.pathname, title } : null;
      },
      (next) => {
        if (next) this.setTitle(next.pathname, next.title);
      },
      { fireImmediately: true, equals: comparer.structural },
    );
  }
}
