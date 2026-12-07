import { appendBreadcrumb } from "@/breadcrumbs/lib/append-breadcrumb";
import { getUserPosts } from "@/posts/api";
import type { ProfilePageModuleContextType } from "@/profile/provider/config";
import { ROUTE_ID } from "@/shared/constants/routes";
import { appendAutoRun } from "@/shared/lib/autorun";
import { createEffect, type ParamsWithSignal } from "@/shared/lib/create-effect";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";
import { noop } from "@/shared/lib/noop";
import { getUser } from "@/users/api";

type ViewModel = ViewModelConstructor<ProfilePageModuleContextType>;

export class ProfileVM implements ViewModel {
  constructor(public context: ProfilePageModuleContextType) {
    makeViewModel(this);
  }

  get userId() {
    return Number(this.context.appRouter.params.userId);
  }

  get model() {
    return this.context.profileModel;
  }

  /** Пользователь из стора, если он соответствует текущему :userId */
  get user() {
    const { user } = this.model;
    return user?.id === this.userId ? user : null;
  }

  loadProfile = createEffect(
    async ({ signal, userId }: ParamsWithSignal<{ userId: number }>) => {
      const [user, posts] = await Promise.all([
        getUser({ id: userId, signal }),
        getUserPosts({ userId, signal }),
      ]);
      this.model.user = user;
      this.model.posts = posts;
    },
  );

  afterMount() {
    appendAutoRun(this, () => {
      this.loadProfile({ userId: this.userId }).catch(noop);
    });

    // крошка берёт имя из стора страницы — отдельного запроса нет
    appendBreadcrumb(
      this,
      this.context.breadcrumbsModel,
      ROUTE_ID.user,
      () => this.user?.name,
    );
  }

  beforeUnmount() {
    this.loadProfile.abortController?.abort();
  }
}
