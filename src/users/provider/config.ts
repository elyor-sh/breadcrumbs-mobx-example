import { createContext } from "react";

import { createUseStore } from "@/shared/lib/create-use-store";
import type { ValidatedQueryParams } from "@/shared/lib/query-params";
import type { userListQueryParamsSchema } from "@/users/api";
import { UsersModel } from "@/users/model";

export class UsersPageModule {
  usersModel: UsersModel;

  constructor(
    public queryParams: ValidatedQueryParams<typeof userListQueryParamsSchema>,
  ) {
    this.usersModel = new UsersModel();
  }
}

export const UsersPageModuleContext = createContext<
  UsersPageModule | undefined
>(undefined);

export type UsersPageModuleContextType = UsersPageModule;

export const useUsersPageModuleContext = createUseStore(UsersPageModuleContext);
