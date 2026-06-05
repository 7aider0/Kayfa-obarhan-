import { Outlet } from "react-router-dom";
import NavBar from "../shared/components/NavBar";
import Footer from "../shared/components/Footer";

export default function RootLayout() {
  return (
    <div className=" flex flex-col items-center overflow-hidden">
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}
