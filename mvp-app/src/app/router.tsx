import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "./shell";
import { HomePage } from "../pages/HomePage";
import { PlaybookPage } from "../pages/PlaybookPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "playbook", element: <PlaybookPage /> },
    ],
  },
]);
