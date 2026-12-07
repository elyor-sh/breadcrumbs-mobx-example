import { createContext } from "react";

import type { BreadcrumbsModel } from "@/breadcrumbs/model";
import { ProfileModel } from "@/profile/model";
import { createUseStore } from "@/shared/lib/create-use-store";
import type { AppRouter } from "@/shared/lib/use-init-router";

export class ProfilePageModule {
  profileModel: ProfileModel;

  constructor(
    public appRouter: AppRouter,
    public breadcrumbsModel: BreadcrumbsModel,
  ) {
    this.profileModel = new ProfileModel();
  }
}

export const ProfilePageModuleContext = createContext<
  ProfilePageModule | undefined
>(undefined);

export type ProfilePageModuleContextType = ProfilePageModule;

export const useProfilePageModuleContext = createUseStore(
  ProfilePageModuleContext,
);
