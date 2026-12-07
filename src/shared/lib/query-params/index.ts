/* eslint-disable @typescript-eslint/no-explicit-any */
import { makeAutoObservable } from "mobx";
import qs from "query-string";
import type { z, ZodObject } from "zod";

export function parseQueryParams<T extends Record<string, unknown>>(
  search: string,
): T {
  return qs.parse(search) as T;
}

export function stringifyQueryParams(params: Record<string, unknown>): string {
  return qs.stringify(params, { skipNull: true, skipEmptyString: true });
}

/**
 * Типобезопасные query-параметры. Значения всегда читаются из роутера,
 * поэтому корректно работают кнопки «назад/вперёд» и переходы по крошкам.
 */
export class ValidatedQueryParams<S extends ZodObject<any>> {
  constructor(
    public readonly getParams: () => unknown,
    public readonly setQueryParams: (queryParams: Partial<z.infer<S>>) => void,
    public readonly schema: S,
  ) {
    makeAutoObservable(
      this,
      { getParams: false, setQueryParams: false, schema: false },
      { autoBind: true },
    );
  }

  get params(): z.infer<S> {
    const result = this.schema.safeParse(this.getParams());
    return result.success ? result.data : this.schema.parse({});
  }

  set(next: Partial<z.infer<S>>) {
    this.setQueryParams(next);
  }
}
