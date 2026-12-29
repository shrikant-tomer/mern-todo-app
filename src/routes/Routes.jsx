import { createBrowserRouter } from "react-router-dom";

import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";

import HomePage from "../pages/HomePage";
import CreateTODO from "../pages/CreateTODO";
import AllTodos from "../pages/AllTodos";
import EditTodos from "../pages/EditTodos";
import NotFound from "../pages/NotFound";

import Login from "../pages/Login";
import Register from "../pages/Register";

export const routes = createBrowserRouter([
  // Public routes
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  // Protected application routes
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "create",
            element: <CreateTODO />,
          },
          {
            path: "all",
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
    ],
  },
]);
