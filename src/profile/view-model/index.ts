import { getUserPosts } from "@/posts/api";
import type { ProfilePageModuleContextType } from "@/profile/provider/config";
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
  }

  beforeUnmount() {
    this.loadProfile.abortController?.abort();
  }
}
