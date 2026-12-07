import type { Params } from "react-router";

import {
  type BreadcrumbArgs,
  type BreadcrumbConfig,
  type BreadcrumbItem,
  getBreadcrumbConfig,
} from "@/breadcrumbs/config";
import type { GlobalsContextType } from "@/providers/global/config";
import type { ModulesRegistry } from "@/providers/global/modules-registry";
import { appendAutoRun, appendReaction } from "@/shared/lib/autorun";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";

type ViewModel = ViewModelConstructor<GlobalsContextType>;

type Crumb = {
  pathname: string;
  params: Params;
  fallback: string;
  /** заголовок из смонтированного стора, если есть */
  live: string | undefined;
};

const APP_TITLE = "Breadcrumbs demo";

export class BreadcrumbsVM implements ViewModel {
  constructor(public context: GlobalsContextType) {
    makeViewModel(this);
  }

  get crumbs(): Crumb[] {
    const { appRouter, modulesRegistry } = this.context;

    return appRouter.matches.flatMap((match) => {
      const config = getBreadcrumbConfig(match.route.handle);
      if (!config) return [];

      const args = { params: match.params, pathname: match.pathname };
      return [
        {
          pathname: match.pathname,
          params: match.params,
          fallback: getFallback(config, args),
          live: selectFromStores(config, args, modulesRegistry),
        },
      ];
    });
  }

  get items(): BreadcrumbItem[] {
    const { appRouter, breadcrumbsModel } = this.context;

    return this.crumbs.map(({ pathname, fallback, live }, index, list) => {
      const current = index === list.length - 1;
      return {
        id: pathname,
        title: live ?? breadcrumbsModel.titles[pathname] ?? fallback,
        current,
        to: current ? pathname : appRouter.withSavedSearch(pathname),
      };
    });
  }

  afterMount() {
    // запоминаем заголовки из сторов, чтобы они оставались после ухода со страницы
    appendReaction(
      this,
      () => this.crumbs.filter((crumb) => crumb.live),
      (crumbs) =>
        crumbs.forEach(({ pathname, live }) =>
          this.context.breadcrumbsModel.setTitle(pathname, live!),
        ),
      { fireImmediately: true },
    );

    appendAutoRun(this, () => {
      const current = this.items.at(-1);
      document.title = current ? `${current.title} · ${APP_TITLE}` : APP_TITLE;
    });
  }
}

// Важно: функции вне класса — методы VM становятся action (untracked),
// а здесь нужно, чтобы computed отслеживал чтение сторов.

function getFallback(config: BreadcrumbConfig, args: BreadcrumbArgs): string {
  const title = typeof config === "object" ? config.fallback : config;
  return typeof title === "function" ? title(args) : title;
}

function selectFromStores(
  config: BreadcrumbConfig,
  args: BreadcrumbArgs,
  registry: ModulesRegistry,
): string | undefined {
  if (typeof config !== "object") return undefined;

  for (const source of config.from) {
    const module = registry.get(source.context);
    const title = module ? source.select(module, args) : undefined;
    if (title) return title;
  }
  return undefined;
}
