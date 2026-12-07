import { createContext, useState } from "react";

import { createUseStore } from "@/shared/lib/create-use-store";
import {
  AppRouter,
  type DataRouter,
  useInitRouter,
} from "@/shared/lib/use-init-router";

export class Globals {
  appRouter: AppRouter;

  constructor(appRouter: AppRouter) {
    this.appRouter = appRouter;
  }
}

export const GlobalsContext = createContext<Globals | undefined>(undefined);

export type GlobalsContextType = Globals;

export const useGlobalsContext = createUseStore(GlobalsContext);

export const useInitGlobals = (router: DataRouter) => {
  const appRouter = useInitRouter(router);
  const [globals] = useState(() => new Globals(appRouter));

  return globals;
};
