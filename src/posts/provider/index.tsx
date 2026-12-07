import { type ReactNode, useState } from "react";

import { PostPageModule, PostPageModuleContext } from "@/posts/provider/config";
import { useGlobalsContext } from "@/providers/global/config";

export const PostProvider = ({ children }: { children: ReactNode }) => {
  const { context } = useGlobalsContext();
  const [postPageModule] = useState(
    () => new PostPageModule(context.appRouter, context.breadcrumbsModel),
  );

  return (
    <PostPageModuleContext value={postPageModule}>
      {children}
    </PostPageModuleContext>
  );
};
