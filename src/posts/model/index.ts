import { makeAutoObservable } from "mobx";

import type { Comment, Post } from "@/posts/api";

export class PostModel {
  post: Post | null = null;
  comments: Comment[] = [];

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }
}
