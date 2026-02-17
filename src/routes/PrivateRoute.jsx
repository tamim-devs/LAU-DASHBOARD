import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem("adminAuth");

  return isAuth === "true" ? children : <Navigate to="/" />;
};

export default PrivateRoute;
