import { createBrowserRouter, RouterProvider } from "react-router";

import { Layout } from "./components/Layout";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: TaskList,
      },
      {
        path: "create",
        Component: TaskForm,
      },
    ],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
