import React, { useContext } from "react";
import Login from "./pages/Login_test";

import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactTostify.css";

import { AdminContext } from "./context/AdminContext";

const App = () => {
  const { aAtoken } = useContext(AdminContext);

  return aAtoken ? (
    <div>
      <ToastContainer />
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  );
};

export default App;
