import "./globals.css";

import { RouterProvider } from "react-router";

import { router } from "@/app/router";
import { GlobalProvider } from "@/providers/global";

export const App = () => {
  return (
    <GlobalProvider router={router}>
      <RouterProvider router={router} />
    </GlobalProvider>
  );
};
