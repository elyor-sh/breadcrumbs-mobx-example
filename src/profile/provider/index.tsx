import { type ReactNode, useState } from "react";

import {
  ProfilePageModule,
  ProfilePageModuleContext,
} from "@/profile/provider/config";
import { useGlobalsContext } from "@/providers/global/config";

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { context } = useGlobalsContext();
  const [profilePageModule] = useState(
    () => new ProfilePageModule(context.appRouter, context.breadcrumbsModel),
  );

  return (
    <ProfilePageModuleContext value={profilePageModule}>
      {children}
    </ProfilePageModuleContext>
  );
};
