import { Outlet } from "react-router-dom";
import ResponsiveAppBar from "../components/navbar";

const Layout = () => {
  return (
    <>
      <ResponsiveAppBar />
      <div className="pt-3">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
