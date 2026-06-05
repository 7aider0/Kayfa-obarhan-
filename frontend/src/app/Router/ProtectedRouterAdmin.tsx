import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { SpinnerEmpty } from "@/shared/components/SpinnerEmpty";
import { useEffect } from "react";
import { useUserContext } from "../context/AuthContext";

export default function ProtectedRouterAdmin() {
  const {isLoading, user } = useUserContext();
  const navigate = useNavigate();

  if (isLoading) return <SpinnerEmpty />;
  else {
    if (!user) return <Navigate to="/SignIn" replace />;
    if (!user.isAdmin) navigate("/user");

    return <Outlet />;
  }
}
