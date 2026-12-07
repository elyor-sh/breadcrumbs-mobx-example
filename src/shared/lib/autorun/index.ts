/* eslint-disable @typescript-eslint/no-explicit-any */
import { autorun, reaction } from "mobx";

import type { ViewModelConstructor } from "@/shared/lib/create-use-store";

function pushDisposer(ctx: ViewModelConstructor<any>, disposer: () => void) {
  if (!ctx.disposers) {
    ctx.disposers = [];
  }
  ctx.disposers.push(disposer);
}

export function appendAutoRun<C extends ViewModelConstructor<any>>(
  ctx: C,
  ...fns: Array<() => void>
) {
  fns.forEach((fn) => pushDisposer(ctx, autorun(fn)));
}

/** Как appendAutoRun, но реагирует только на изменение `expression`. */
export function appendReaction<C extends ViewModelConstructor<any>, T>(
  ctx: C,
  expression: () => T,
  effect: (value: T) => void,
  options?: { fireImmediately?: boolean },
) {
  pushDisposer(ctx, reaction(expression, effect, options));
}
