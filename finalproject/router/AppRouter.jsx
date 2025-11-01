import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layouts/AuthLayout.jsx";
import HomeLayout from "../layouts/HomeLayout.jsx";
import HomePage from "../pages/HomePage.jsx";
import UsersPage from "../pages/UserPage.jsx";
import ProductPage from "../pages/ProductPage.jsx";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
    },
    {
      path: "/home",
      element: <HomeLayout />,
      children: [
        {
          path: "",
          element: <HomePage />,
        },
        {
          path: "users",
          element: <UsersPage />,
        },
        {
          path: "products",
          element: <ProductPage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;