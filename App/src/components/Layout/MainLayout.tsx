import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar.tsx";
import "./MainLayout.css";

const MainLayout = () => {
  return (
    <div className="">
      <NavBar />
      <main className="content-size">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
