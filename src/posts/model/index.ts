import { makeAutoObservable } from "mobx";

import type { Comment, Post } from "@/posts/api";
import type { User } from "@/users/api";

export class PostModel {
  post: Post | null = null;
  comments: Comment[] = [];
  author: User | null = null;

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }
}
