import { useUserContext } from "@/app/context/AuthContext";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useTheoremContext } from "@/app/context/TheoremContext";
import SideBar from "@/features/user/components/SideBar";
import TopNavBar from "@/features/user/components/TopNavBar";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const { theme } = useThemeContext();
  const { isLoading: isLoadingUser } = useUserContext();
  const { isLoading: isLoadingTheorem } = useTheoremContext();

  const [isSideBarOpen, setIsSideBarOpen] = useState<boolean>(() => {
    return window.innerWidth > 670;
  });
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 640) setIsSideBarOpen(() => false);
      else setIsSideBarOpen(() => true);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isLoadingTheorem || isLoadingUser) return "Loading...";
  return (
    <div className="flex flex-col w-full box-border">
      <TopNavBar setIsSideBarOpen={setIsSideBarOpen} />
      <div
        className={`flex ${theme === "light" ? "bg-light-2" : "bg-dark-3"} w-full box-border`}
        style={{ minHeight: "calc(100vh - 76px)" }}
      >
        <SideBar isSideBarOpen={isSideBarOpen} />
        <Outlet />
      </div>
    </div>
  );
}
