import NavBar from "@/shared/components/NavBar";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex flex-col w-full">
      <NavBar />
      <Outlet />
    </div>
  );
}
