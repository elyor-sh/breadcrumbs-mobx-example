/* eslint-disable @typescript-eslint/no-explicit-any */
import { action, observable } from "mobx";
import type { Context } from "react";

type Entry = { value: unknown; count: number };

/**
 * Observable-реестр смонтированных сторов (Context -> value).
 * Заполняется автоматически из createUseStore — руками ничего регистрировать не нужно.
 */
class StoreRegistry {
  private readonly entries = observable.map<Context<any>, Entry>(undefined, {
    deep: false,
  });

  get<T>(context: Context<T | undefined>): T | undefined {
    return this.entries.get(context)?.value as T | undefined;
  }

  /** Учёт ссылок: стор виден, пока смонтирован хотя бы один его потребитель. */
  retain = action(<T>(context: Context<T | undefined>, value: T) => {
    const entry = this.entries.get(context);
    if (entry?.value === value) {
      entry.count += 1;
    } else {
      this.entries.set(context, { value, count: 1 });
    }
    return () => this.release(context, value);
  });

  private release = action(<T>(context: Context<T | undefined>, value: T) => {
    const entry = this.entries.get(context);
    if (entry?.value !== value) return;
    entry.count -= 1;
    if (entry.count <= 0) this.entries.delete(context);
  });
}

export const storeRegistry = new StoreRegistry();
