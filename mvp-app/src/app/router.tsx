import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "./shell";
import { HomePage } from "../pages/HomePage";
import { PlaybookPage } from "../pages/PlaybookPage";
import { CoachToolsPage } from "../pages/CoachToolsPage";
import { SchedulePage } from "../pages/SchedulePage";
import { DepthPage } from "../pages/DepthPage";
import { TeamPage } from "../pages/TeamPage";
import { FilmPage } from "../pages/FilmPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "playbook", element: <PlaybookPage /> },
      { path: "coach-tools", element: <CoachToolsPage /> },
      { path: "schedule", element: <SchedulePage /> },
      { path: "depth", element: <DepthPage /> },
      { path: "team", element: <TeamPage /> },
      { path: "film", element: <FilmPage /> },
    ],
  },
]);
