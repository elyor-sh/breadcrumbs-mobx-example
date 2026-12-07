import { type ReactNode, useState } from "react";

import { PostPageModule, PostPageModuleContext } from "@/posts/provider/config";
import { useGlobalsContext } from "@/providers/global/config";
import { ModuleProvider } from "@/providers/global/module-provider";

export const PostProvider = ({ children }: { children: ReactNode }) => {
  const { context } = useGlobalsContext();
  const [postPageModule] = useState(
    () => new PostPageModule(context.appRouter),
  );

  return (
    <ModuleProvider context={PostPageModuleContext} value={postPageModule}>
      {children}
    </ModuleProvider>
  );
};
