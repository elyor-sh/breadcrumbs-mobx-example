import { getPost, getPostComments } from "@/posts/api";
import type { PostPageModuleContextType } from "@/posts/provider/config";
import { appendAutoRun } from "@/shared/lib/autorun";
import { createEffect, type ParamsWithSignal } from "@/shared/lib/create-effect";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";
import { noop } from "@/shared/lib/noop";
import { getUser } from "@/users/api";

type ViewModel = ViewModelConstructor<PostPageModuleContextType>;

export class PostDetailsVM implements ViewModel {
  constructor(public context: PostPageModuleContextType) {
    makeViewModel(this);
  }

  get postId() {
    return Number(this.context.appRouter.params.postId);
  }

  get model() {
    return this.context.postModel;
  }

  loadPost = createEffect(
    async ({ signal, postId }: ParamsWithSignal<{ postId: number }>) => {
      const [post, comments] = await Promise.all([
        getPost({ id: postId, signal }),
        getPostComments({ postId, signal }),
      ]);
      // в реальном API автор часто приходит вместе с постом; здесь догружаем —
      // он нужен самой странице (ссылка «Автор»)
      const author = await getUser({ id: post.userId, signal });

      this.model.post = post;
      this.model.comments = comments;
      this.model.author = author;
    },
  );

  afterMount() {
    appendAutoRun(this, () => {
      this.loadPost({ postId: this.postId }).catch(noop);
    });
  }

  beforeUnmount() {
    this.loadPost.abortController?.abort();
  }
}
