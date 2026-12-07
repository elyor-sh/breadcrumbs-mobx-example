import { appendBreadcrumb } from "@/breadcrumbs/lib/append-breadcrumb";
import { getPost, getPostComments } from "@/posts/api";
import type { PostPageModuleContextType } from "@/posts/provider/config";
import { ROUTE_ID } from "@/shared/constants/routes";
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

  /** Пост из стора, если он соответствует текущему :postId */
  get post() {
    const { post } = this.model;
    return post?.id === this.postId ? post : null;
  }

  loadPost = createEffect(
    async ({ signal, postId }: ParamsWithSignal<{ postId: number }>) => {
      const [post, comments] = await Promise.all([
        getPost({ id: postId, signal }),
        getPostComments({ postId, signal }),
      ]);
      // в реальном API автор часто приходит вместе с постом;
      // тут догружаем — он нужен самой странице, а крошка лишь переиспользует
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

    const { breadcrumbsModel } = this.context;
    appendBreadcrumb(this, breadcrumbsModel, ROUTE_ID.post, () => this.post?.title);
    // родительская крошка тоже заполняется из данных этой страницы (deep link)
    appendBreadcrumb(this, breadcrumbsModel, ROUTE_ID.user, () =>
      this.post ? this.model.author?.name : null,
    );
  }

  beforeUnmount() {
    this.loadPost.abortController?.abort();
  }
}
