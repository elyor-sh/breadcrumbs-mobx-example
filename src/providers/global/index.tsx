import type { ReactNode } from "react";

import { GlobalsContext, useInitGlobals } from "@/providers/global/config";
import type { DataRouter } from "@/shared/lib/use-init-router";

type Props = {
  router: DataRouter;
  children: ReactNode;
};

export const GlobalProvider = ({ router, children }: Props) => {
  const globals = useInitGlobals(router);

  return <GlobalsContext value={globals}>{children}</GlobalsContext>;
};
