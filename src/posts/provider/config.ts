import { createContext } from "react";

import { PostModel } from "@/posts/model";
import { createUseStore } from "@/shared/lib/create-use-store";
import type { AppRouter } from "@/shared/lib/use-init-router";

export class PostPageModule {
  postModel: PostModel;

  constructor(public appRouter: AppRouter) {
    this.postModel = new PostModel();
  }
}

export const PostPageModuleContext = createContext<PostPageModule | undefined>(
  undefined,
);

export type PostPageModuleContextType = PostPageModule;

export const usePostPageModuleContext = createUseStore(PostPageModuleContext);
