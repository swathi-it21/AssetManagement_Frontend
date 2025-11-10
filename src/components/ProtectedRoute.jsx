import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    // if not logged in
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(role)) {
    // logged in but wrong role
    return <Navigate to="/" replace />;
  }

  return children;
}
