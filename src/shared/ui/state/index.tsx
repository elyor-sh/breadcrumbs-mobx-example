import type { ReactNode } from "react";

export const Loader = ({ label = "Загрузка…" }: { label?: string }) => (
  <div className="flex items-center gap-2 py-6 text-sm text-slate-500">
    <span className="size-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
    {label}
  </div>
);

export const ErrorMessage = ({ error }: { error: unknown }) => (
  <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
    {error instanceof Error ? error.message : "Что-то пошло не так"}
  </div>
);

export const PageTitle = ({ children }: { children: ReactNode }) => (
  <h1 className="mb-4 text-2xl font-semibold tracking-tight">{children}</h1>
);
