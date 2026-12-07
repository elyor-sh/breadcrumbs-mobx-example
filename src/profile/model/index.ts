import { makeAutoObservable } from "mobx";

import type { Post } from "@/posts/api";
import type { User } from "@/users/api";

export class ProfileModel {
  user: User | null = null;
  posts: Post[] = [];

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }
}
