/* eslint-disable @typescript-eslint/no-explicit-any */
import type { BreadcrumbsModel } from "@/breadcrumbs/model";
import type { RouteId } from "@/shared/constants/routes";
import type { ViewModelConstructor } from "@/shared/lib/create-use-store";

/**
 * Как appendAutoRun: привязка живёт, пока смонтирована VM.
 *
 * appendBreadcrumb(this, this.context.breadcrumbsModel, ROUTE_ID.post, () => this.post?.title);
 */
export function appendBreadcrumb<C extends ViewModelConstructor<any>>(
  ctx: C,
  model: BreadcrumbsModel,
  routeId: RouteId,
  getTitle: () => string | null | undefined,
) {
  if (!ctx.disposers) {
    ctx.disposers = [];
  }
  ctx.disposers.push(model.bindTitle(routeId, getTitle));
}
