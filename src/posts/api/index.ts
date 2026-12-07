import { z } from "zod";

import { http } from "@/shared/http";

export const postSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string(),
});

export const commentSchema = z.object({
  id: z.number(),
  postId: z.number(),
  name: z.string(),
  email: z.string(),
  body: z.string(),
});

export type Post = z.infer<typeof postSchema>;
export type Comment = z.infer<typeof commentSchema>;

export async function getUserPosts({
  userId,
  signal,
}: {
  userId: number;
  signal?: AbortSignal;
}) {
  const { data } = await http.get<Post[]>("/posts", {
    params: { userId },
    signal,
  });
  return postSchema.array().parse(data);
}

export async function getPost({
  id,
  signal,
}: {
  id: number;
  signal?: AbortSignal;
}) {
  const { data } = await http.get<Post>(`/posts/${id}`, { signal });
  return postSchema.parse(data);
}

export async function getPostComments({
  postId,
  signal,
}: {
  postId: number;
  signal?: AbortSignal;
}) {
  const { data } = await http.get<Comment[]>(`/posts/${postId}/comments`, {
    signal,
  });
  return commentSchema.array().parse(data);
}
