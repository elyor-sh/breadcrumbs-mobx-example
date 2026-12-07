/* eslint-disable @typescript-eslint/no-explicit-any */
import { makeAutoObservable, observable } from "mobx";
import type { Context } from "react";

/**
 * Observable-реестр смонтированных page module (Context -> instance).
 * Нужен, чтобы код вне дерева провайдера (конфиг роута / крошки) мог читать стор страницы.
 */
export class ModulesRegistry {
  readonly modules = observable.map<Context<any>, unknown>(undefined, {
    deep: false,
  });

  constructor() {
    makeAutoObservable(this, { modules: false }, { autoBind: true });
  }

  get<T>(context: Context<T | undefined>): T | undefined {
    return this.modules.get(context) as T | undefined;
  }

  register<T>(context: Context<T | undefined>, module: T) {
    this.modules.set(context, module);
    return () => this.unregister(context, module);
  }

  unregister<T>(context: Context<T | undefined>, module: T) {
    if (this.modules.get(context) === module) {
      this.modules.delete(context);
    }
  }
}
