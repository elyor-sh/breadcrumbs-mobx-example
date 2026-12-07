import { type ReactNode, useState } from "react";

import {
  ProfilePageModule,
  ProfilePageModuleContext,
} from "@/profile/provider/config";
import { useGlobalsContext } from "@/providers/global/config";
import { ModuleProvider } from "@/providers/global/module-provider";

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { context } = useGlobalsContext();
  const [profilePageModule] = useState(
    () => new ProfilePageModule(context.appRouter),
  );

  return (
    <ModuleProvider context={ProfilePageModuleContext} value={profilePageModule}>
      {children}
    </ModuleProvider>
  );
};
