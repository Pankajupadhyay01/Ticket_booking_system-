import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

type ProtectedRouteProps = {
  role?: "user" | "admin";
};

export const ProtectedRoute = ({ role }: ProtectedRouteProps) => {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (role && user.role !== role) { 
    return <Navigate to="/shows" replace />;
  }

  return <Outlet />;
};
