import axios from "axios";
import { axiosInstance } from "../config/AxiosInstance";

export const fetchUsers = async () => {
  let response = await axiosInstance.get("/users");
  console.log("user api triggered....");
  return response.data;
};

export const addNewUser = async (data) => {
  let newUser = await axiosInstance.post("/users");
  return newUser.data;
};
