import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { SpinnerEmpty } from "@/shared/components/SpinnerEmpty";
import { useUserContext } from "../context/AuthContext";

export default function ProtectedRouter() {
  const { isLoading, user } = useUserContext();
  const navigate = useNavigate();

  if (isLoading) return <SpinnerEmpty />;
  else {
    if (!user) return <Navigate to="/SignIn" replace />;
    if (user?.isAdmin) navigate("/admin");
    return <Outlet />;
  }
}
