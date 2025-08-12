import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addNewUser, fetchUsers } from "../apis/UserApis";

export const fetchUsersHook = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    staleTime: Infinity,
  });
};

export const addNewUserHook = (data) => {
  let queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["New User"],
    mutationFn: () => {
      return addNewUser(data);
    },
    onSuccess: (res) => {
      alert("user created successfully");
      console.log(res);
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      console.log(error);
    },
  });
};
