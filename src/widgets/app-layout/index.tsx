import { NavLink, Outlet } from "react-router";

import { Breadcrumbs } from "@/breadcrumbs/ui";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm transition-colors ${
    isActive
      ? "bg-slate-900 text-white"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

export const AppLayout = () => {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <NavLink to="/" className="font-semibold">
            React Router + MobX
          </NavLink>
          <nav className="flex gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Главная
            </NavLink>
            <NavLink to="/users" className={navLinkClass}>
              Пользователи
            </NavLink>
          </nav>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-3">
          <Breadcrumbs />
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};
