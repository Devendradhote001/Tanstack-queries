import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { fetchUsersHook } from "../hooks/UsersHook";

const UsersScreen = () => {
  const { data, isLoading, error } = fetchUsersHook();
  console.log(data);

  console.log(error);

  if (isLoading) return <h1>Loading users....</h1>;

  return (
    <div>
      <ul>
        {data?.map((val) => (
          <li key={val.id}>{val.name.firstname}</li>
        ))}
      </ul>
    </div>
  );
};

export default UsersScreen;
