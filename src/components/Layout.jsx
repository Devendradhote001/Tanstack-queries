import React from "react";
import { NavLink, Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="flex h-[100%] w-[100%]">
      <nav className="flex flex-col border-r-2 w-[15%] p-5">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/add-user">Add User</NavLink>
        <NavLink to="/products">Products</NavLink>
      </nav>
      <div className="w-[85%] p-5">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
