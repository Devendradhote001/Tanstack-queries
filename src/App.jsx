import React from "react";
import AppRouter from "./components/AppRouter";
import { MYCOntextProvider } from "./Context/UsersContext";

const App = () => {
  return (
    <div className="w-[100vw] h-[100vh]">
      <MYCOntextProvider>
        <AppRouter />
      </MYCOntextProvider>
    </div>
  );
};

export default App;
