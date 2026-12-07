/* eslint-disable @typescript-eslint/no-explicit-any */
import { type AnnotationsMap, makeAutoObservable } from "mobx";

import { WITH_ASYNC_STATE_MARK } from "@/shared/lib/create-effect";

type MakeObservableOptions = Parameters<typeof makeAutoObservable>[2];

export function makeViewModel<T extends object>(
  instance: T,
  overrides?: AnnotationsMap<T, never>,
  options?: MakeObservableOptions,
): T {
  const localOverrides: Record<string, false> = {
    context: false,
    props: false,
    ...(overrides as Record<string, false> | undefined),
  };

  for (const key of Object.getOwnPropertyNames(instance)) {
    const value = (instance as any)[key];

    if (
      typeof value === "function" &&
      value.__withAsyncState__ === WITH_ASYNC_STATE_MARK
    ) {
      localOverrides[key] = false;
    }
  }

  return makeAutoObservable(instance, localOverrides as any, {
    autoBind: true,
    ...options,
  });
}
