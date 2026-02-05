import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { isAuth } = useAuthContext();
  return isAuth ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;