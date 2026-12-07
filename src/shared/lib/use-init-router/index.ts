import { makeAutoObservable, observable } from "mobx";
import { useEffect, useState } from "react";
import type {
  createBrowserRouter,
  Location,
  Params,
  RouterState,
} from "react-router";

import {
  parseQueryParams,
  stringifyQueryParams,
} from "@/shared/lib/query-params";

export type DataRouter = ReturnType<typeof createBrowserRouter>;

type NavigateOptions = { replace?: boolean };

/** Observable-обёртка над react-router: location, matches, params, query. */
export class AppRouter {
  location: Location;
  matches: RouterState["matches"];
  /** Последний search для каждого pathname — чтобы крошки возвращали фильтры */
  savedSearch: Record<string, string> = {};

  constructor(public readonly router: DataRouter) {
    this.location = router.state.location;
    this.matches = router.state.matches;
    this.savedSearch[this.location.pathname] = this.location.search;

    makeAutoObservable(
      this,
      { router: false, location: observable.ref, matches: observable.ref },
      { autoBind: true },
    );
  }

  get pathname() {
    return this.location.pathname;
  }

  get params(): Params {
    return this.matches.at(-1)?.params ?? {};
  }

  get queryParams(): Record<string, unknown> {
    return parseQueryParams(this.location.search);
  }

  sync(state: RouterState) {
    if (state.location !== this.location) {
      this.location = state.location;
      this.savedSearch[state.location.pathname] = state.location.search;
    }
    if (state.matches !== this.matches) {
      this.matches = state.matches;
    }
  }

  withSavedSearch(pathname: string) {
    return `${pathname}${this.savedSearch[pathname] ?? ""}`;
  }

  setQueryParams(queryParams: Record<string, unknown>) {
    const search = stringifyQueryParams({
      ...this.queryParams,
      ...queryParams,
    });
    void this.router.navigate(
      { pathname: this.pathname, search: search ? `?${search}` : "" },
      { replace: true },
    );
  }

  push(path: string, options?: NavigateOptions) {
    void this.router.navigate(path, options);
  }

  replace(path: string) {
    void this.router.navigate(path, { replace: true });
  }

  back() {
    void this.router.navigate(-1);
  }
}

export const useInitRouter = (router: DataRouter) => {
  const [appRouter] = useState(() => new AppRouter(router));

  useEffect(() => {
    appRouter.sync(router.state);
    return router.subscribe(appRouter.sync);
  }, [router, appRouter]);

  return appRouter;
};
