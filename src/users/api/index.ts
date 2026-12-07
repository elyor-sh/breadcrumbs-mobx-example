import { z } from "zod";

import { http } from "@/shared/http";

export const userListQueryParamsSchema = z.object({
  q: z.string().optional(),
});

export type UserListQueryParams = z.infer<typeof userListQueryParamsSchema>;

export const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  username: z.string(),
  email: z.string(),
  phone: z.string(),
  website: z.string(),
  company: z.object({ name: z.string() }),
});

export type User = z.infer<typeof userSchema>;

export async function getUsers({ signal }: { signal?: AbortSignal } = {}) {
  const { data } = await http.get<User[]>("/users", { signal });
  return userSchema.array().parse(data);
}

export async function getUser({
  id,
  signal,
}: {
  id: number;
  signal?: AbortSignal;
}) {
  const { data } = await http.get<User>(`/users/${id}`, { signal });
  return userSchema.parse(data);
}
