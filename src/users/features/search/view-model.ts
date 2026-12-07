import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";
import type { UsersPageModuleContextType } from "@/users/provider/config";

type ViewModel = ViewModelConstructor<UsersPageModuleContextType>;

export class UserSearchVM implements ViewModel {
  search: string;

  constructor(public context: UsersPageModuleContextType) {
    this.search = context.queryParams.params.q ?? "";
    makeViewModel(this);
  }

  setSearch(value: string) {
    this.search = value;
    this.context.queryParams.set({ q: value || undefined });
  }
}
