import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import HomePage from "../pages/HomePage";
import CreateTODO from "../pages/CreateTODO";
import AllTodos from "../pages/AllTodos";
import EditTodos from "../pages/EditTodos";
import NotFound from "../pages/NotFound";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/create",
        element: <CreateTODO />,
      },
      {
        path: "/all",
        element: <AllTodos />,
      },
      {
        path: "edit/:id",
        element: <EditTodos />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
