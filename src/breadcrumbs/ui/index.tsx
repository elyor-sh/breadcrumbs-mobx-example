import { observer } from "mobx-react-lite";
import { Link } from "react-router";

import { BreadcrumbsVM } from "@/breadcrumbs/view-model";
import { useGlobalsContext } from "@/providers/global/config";

export const Breadcrumbs = observer(() => {
  const { vm } = useGlobalsContext(BreadcrumbsVM);

  return (
    <nav aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        {vm.items.map((item, index) => (
          <li key={item.id} className="flex min-w-0 items-center gap-1.5">
            {index > 0 && <span className="text-slate-300">/</span>}
            {item.current ? (
              <span
                aria-current="page"
                className={`max-w-xs truncate font-medium text-slate-900 ${item.resolving ? "animate-pulse" : ""}`}
              >
                {item.title}
              </span>
            ) : (
              <Link
                to={item.to}
                className={`max-w-xs truncate transition-colors hover:text-slate-900 ${item.resolving ? "animate-pulse" : ""}`}
              >
                {item.title}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
});

Breadcrumbs.displayName = "Breadcrumbs";
