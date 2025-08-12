import { createContext, useState } from "react";

export let MyUsers = createContext();

export const MYCOntextProvider = ({ children }) => {
  const [usersData, setUsersData] = useState();

  return (
    <MyUsers.Provider value={{ usersData, setUsersData }}>
      {children}
    </MyUsers.Provider>
  );
};
