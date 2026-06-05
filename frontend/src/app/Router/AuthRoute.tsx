import { Outlet, useNavigate } from "react-router-dom";
import { SpinnerEmpty } from "@/shared/components/SpinnerEmpty";
import { useUserContext } from "../context/AuthContext";

export default function AuthRoute() {
  const {isLoading, user } = useUserContext();
  const navigate = useNavigate();

  if (isLoading) return <SpinnerEmpty />;
  else if (user) {
    if (user?.isAdmin) navigate("/admin");
    else navigate("/user");
  } else return <Outlet />;
}
