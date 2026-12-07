import {
  type BreadcrumbItem,
  getBreadcrumbConfig,
} from "@/breadcrumbs/config";
import type { GlobalsContextType } from "@/providers/global/config";
import { appendAutoRun } from "@/shared/lib/autorun";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";

type ViewModel = ViewModelConstructor<GlobalsContextType>;

const APP_TITLE = "Breadcrumbs demo";

export class BreadcrumbsVM implements ViewModel {
  constructor(public context: GlobalsContextType) {
    makeViewModel(this);
  }

  /** Список крошек = совпавшие роуты с `handle.breadcrumb` */
  get items(): BreadcrumbItem[] {
    const { appRouter, breadcrumbsModel } = this.context;

    const crumbs = appRouter.matches.flatMap((match) => {
      const config = getBreadcrumbConfig(match.route.handle);
      if (!config) return [];

      const fallback =
        typeof config === "function"
          ? config({ params: match.params, pathname: match.pathname })
          : config;

      return [
        {
          pathname: match.pathname,
          title: breadcrumbsModel.titles[match.pathname] ?? fallback,
        },
      ];
    });

    return crumbs.map(({ pathname, title }, index) => {
      const current = index === crumbs.length - 1;
      return {
        id: pathname,
        title,
        current,
        to: current ? pathname : appRouter.withSavedSearch(pathname),
      };
    });
  }

  afterMount() {
    appendAutoRun(this, () => {
      const current = this.items.at(-1);
      document.title = current ? `${current.title} · ${APP_TITLE}` : APP_TITLE;
    });
  }
}
