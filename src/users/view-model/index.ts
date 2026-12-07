import { createEffect } from "@/shared/lib/create-effect";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";
import { makeViewModel } from "@/shared/lib/make-view-model";
import { noop } from "@/shared/lib/noop";
import { getUsers, type User } from "@/users/api";
import type { UsersPageModuleContextType } from "@/users/provider/config";

type ViewModel = ViewModelConstructor<UsersPageModuleContextType>;

export class UserListVM implements ViewModel {
  constructor(public context: UsersPageModuleContextType) {
    makeViewModel(this);
  }

  get users() {
    const query = this.context.queryParams.params.q?.trim().toLowerCase();
    const list = this.context.usersModel.userList;
    if (!query) return list;

    return list.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
  }

  loadUsers = createEffect(async ({ signal }) => {
    this.setUsers(await getUsers({ signal }));
  });

  setUsers(users: User[]) {
    this.context.usersModel.userList = users;
  }

  afterMount() {
    this.loadUsers().catch(noop);
  }

  beforeUnmount() {
    this.loadUsers.abortController?.abort();
  }
}
