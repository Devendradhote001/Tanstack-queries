import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout";
import MainScreen from "../screens/MainScreen";
import UsersScreen from "../screens/UsersScreen";
import AddNewUser from "../screens/AddNewUser";
import ProductsScreen from "../screens/ProductsScreen";
// import { fetchUsersData } from "../apis/UsersApis";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: Layout,
      children: [
        {
          index: true,
          Component: MainScreen,
        },
        {
          path: "/users",
          Component: UsersScreen,
          //   loader: fetchUsersData,
          //   hydrateFallbackElement: <h1>Loading users....</h1>,
        },
        {
          path: "/add-user",
          Component: AddNewUser,
        },
        {
          path: "/products",
          Component: ProductsScreen,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
