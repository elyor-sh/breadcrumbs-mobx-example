import { Link } from "react-router";

import { PageTitle } from "@/shared/ui/state";

export const NotFoundPage = () => {
  return (
    <>
      <PageTitle>404 — страница не найдена</PageTitle>
      <Link to="/" className="text-sm text-blue-600 hover:underline">
        На главную
      </Link>
    </>
  );
};
