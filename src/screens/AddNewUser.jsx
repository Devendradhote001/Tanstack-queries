import {
  QueryClient,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { addNewUserHook } from "../hooks/UsersHook";

const AddNewUser = () => {
  let queryClient = useQueryClient();
  const addUser = addNewUserHook();

  const { register, handleSubmit, reset } = useForm();

  const formHandler = (data) => {
    addUser.mutate(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(formHandler)} action="">
        <input {...register("username")} type="text" placeholder="username" />
        <input {...register("email")} type="eamil" placeholder="email" />
        <input
          {...register("password")}
          type="password"
          placeholder="password"
        />
        <input
          disabled={addUser.isPending}
          type="submit"
          value={addUser.isPending ? "Loading..." : "Create"}
        />
      </form>
    </div>
  );
};

export default AddNewUser;
