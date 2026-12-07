import { type ReactNode, useState } from "react";

import { useGlobalsContext } from "@/providers/global/config";
import { ValidatedQueryParams } from "@/shared/lib/query-params";
import { userListQueryParamsSchema } from "@/users/api";
import {
  UsersPageModule,
  UsersPageModuleContext,
} from "@/users/provider/config";

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const { context } = useGlobalsContext();
  const [usersPageModule] = useState(
    () =>
      new UsersPageModule(
        new ValidatedQueryParams(
          () => context.appRouter.queryParams,
          context.appRouter.setQueryParams,
          userListQueryParamsSchema,
        ),
      ),
  );

  return (
    <UsersPageModuleContext value={usersPageModule}>
      {children}
    </UsersPageModuleContext>
  );
};
