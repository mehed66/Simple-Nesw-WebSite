import { createBrowserRouter } from "react-router";
import Home from "../layouts/Home";
import About from "../layouts/About";
import Crear from "../layouts/Crear";
import CatagorisNews from "../Pages/CatagorisNews";
import HomeAsside from "../Pages/HomeAsside";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    children: [
     {
          path: '/',
          Component: HomeAsside
     },
      {
        path: "/catagoris/:id",
        Component: CatagorisNews,
        loader: () => fetch("/news.json"),
      },
      
      {
        path: "/carear",
        Component: Crear,
      },
    ],
  },
]);
export default router;
