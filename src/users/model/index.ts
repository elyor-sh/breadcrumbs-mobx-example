import { makeAutoObservable } from "mobx";

import type { User } from "@/users/api";

export class UsersModel {
  userList: User[] = [];

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }
}
