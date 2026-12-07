import { type Context, type ReactNode, useEffect } from "react";

import { useGlobalsContext } from "@/providers/global/config";

type Props<T> = {
  context: Context<T | undefined>;
  value: T;
  children: ReactNode;
};

/** Как `<Context value>`, но ещё регистрирует page module в глобальном реестре. */
export function ModuleProvider<T>({ context: Ctx, value, children }: Props<T>) {
  const { context } = useGlobalsContext();

  useEffect(
    () => context.modulesRegistry.register(Ctx, value),
    [context, Ctx, value],
  );

  return <Ctx value={value}>{children}</Ctx>;
}
