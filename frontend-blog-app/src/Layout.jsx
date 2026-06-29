import { Outlet } from "react-router";
import Navbar from "./components/navbar.component";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default Layout;
