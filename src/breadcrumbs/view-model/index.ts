import type { Params } from "react-router";

import {
  type BreadcrumbConfig,
  type BreadcrumbItem,
  getBreadcrumbConfig,
} from "@/breadcrumbs/config";
import type { GlobalsContextType } from "@/providers/global/config";
import { appendAutoRun } from "@/shared/lib/autorun";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";
import { storeRegistry } from "@/shared/lib/store-registry";

type ViewModel = ViewModelConstructor<GlobalsContextType>;

const APP_TITLE = "Breadcrumbs demo";

export class BreadcrumbsVM implements ViewModel {
  constructor(public context: GlobalsContextType) {
    makeViewModel(this);
  }

  /** Крошки = совпавшие роуты с `handle.breadcrumb` */
  get items(): BreadcrumbItem[] {
    const { appRouter } = this.context;

    const crumbs = appRouter.matches.flatMap((match) => {
      const config = getBreadcrumbConfig(match.route.handle);
      return config
        ? [{ pathname: match.pathname, title: resolveTitle(config, match) }]
        : [];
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

// Вне класса: методы VM — action (untracked), а computed должен отслеживать сторы.
function resolveTitle(
  config: BreadcrumbConfig,
  match: { params: Params; pathname: string },
): string {
  if (typeof config === "string") return config;
  return config({
    params: match.params,
    pathname: match.pathname,
    get: storeRegistry.get.bind(storeRegistry),
  });
}
