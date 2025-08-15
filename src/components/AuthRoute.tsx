// AuthRoute.tsx
import React, { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface AuthRouteProps {
  children: ReactNode;
}

const AuthRoute: React.FC<AuthRouteProps> = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

export default AuthRoute;
