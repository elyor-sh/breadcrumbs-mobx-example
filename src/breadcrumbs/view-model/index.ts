import type { Params } from "react-router";

import {
  type BreadcrumbArgs,
  type BreadcrumbConfig,
  type BreadcrumbItem,
  getBreadcrumbConfig,
} from "@/breadcrumbs/config";
import type { GlobalsContextType } from "@/providers/global/config";
import { appendAutoRun, appendReaction } from "@/shared/lib/autorun";
import { createEffect } from "@/shared/lib/create-effect";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";

type ViewModel = ViewModelConstructor<GlobalsContextType>;

type Crumb = {
  pathname: string;
  params: Params;
  config: BreadcrumbConfig;
};

const APP_TITLE = "Breadcrumbs demo";

export class BreadcrumbsVM implements ViewModel {
  constructor(public context: GlobalsContextType) {
    makeViewModel(this);
  }

  /** Совпавшие роуты, у которых в handle объявлена крошка */
  get crumbs(): Crumb[] {
    return this.context.appRouter.matches.flatMap((match) => {
      const config = getBreadcrumbConfig(match.route.handle);
      return config
        ? [{ pathname: match.pathname, params: match.params, config }]
        : [];
    });
  }

  get items(): BreadcrumbItem[] {
    const { titles } = this.context.breadcrumbsModel;
    const { appRouter } = this.context;

    return this.crumbs.map(({ pathname, params, config }, index, list) => {
      const resolved = titles[pathname];
      const current = index === list.length - 1;

      return {
        id: pathname,
        title: resolved ?? getFallbackTitle(config, { pathname, params }),
        to: current ? pathname : appRouter.withSavedSearch(pathname),
        current,
        resolving:
          !resolved &&
          typeof config !== "string" &&
          !!config.resolve &&
          this.resolveTitles.state.loading,
      };
    });
  }

  resolveTitles = createEffect(async ({ signal }) => {
    const { titles, setTitle } = this.context.breadcrumbsModel;

    const pending = this.crumbs.filter(
      ({ pathname, config }) =>
        typeof config !== "string" && config.resolve && !titles[pathname],
    );

    await Promise.all(
      pending.map(async ({ pathname, params, config }) => {
        if (typeof config === "string" || !config.resolve) return;
        try {
          setTitle(pathname, await config.resolve({ pathname, params, signal }));
        } catch {
          // оставляем fallback-заголовок
        }
      }),
    );
  });

  afterMount() {
    appendReaction(
      this,
      () => this.context.appRouter.matches,
      () => void this.resolveTitles(),
      { fireImmediately: true },
    );

    appendAutoRun(this, () => {
      const current = this.items.at(-1);
      document.title = current ? `${current.title} · ${APP_TITLE}` : APP_TITLE;
    });
  }

  beforeUnmount() {
    this.resolveTitles.abortController?.abort();
  }
}

function getFallbackTitle(config: BreadcrumbConfig, args: BreadcrumbArgs) {
  if (typeof config === "string") return config;
  return typeof config.title === "function" ? config.title(args) : config.title;
}
