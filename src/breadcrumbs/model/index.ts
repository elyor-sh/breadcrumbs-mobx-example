import { makeAutoObservable } from "mobx";

export class BreadcrumbsModel {
  /** Разрешённые асинхронные заголовки: pathname -> title */
  titles: Record<string, string> = {};

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }

  setTitle(pathname: string, title: string) {
    this.titles[pathname] = title;
  }
}
