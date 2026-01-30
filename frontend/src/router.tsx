import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
