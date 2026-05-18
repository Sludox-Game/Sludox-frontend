import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { MatchmakingPage } from "./pages/MatchmakingPage";
import { GamePage } from "./pages/GamePage";
import { LobbyPage } from "./pages/LobbyPage";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/matchmaking",
    Component: MatchmakingPage,
  },
  {
    path: "/lobby/:lobbyId",
    Component: LobbyPage,
  },
  {
    path: "/game/:gameId",
    Component: GamePage,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
