import { makeAutoObservable } from "mobx";

export class BreadcrumbsModel {
  /** Кэш заголовков из сторов: pathname -> title (живёт после unmount страницы) */
  titles: Record<string, string> = {};

  constructor() {
    makeAutoObservable(this, undefined, { autoBind: true });
  }

  setTitle(pathname: string, title: string) {
    this.titles[pathname] = title;
  }
}
