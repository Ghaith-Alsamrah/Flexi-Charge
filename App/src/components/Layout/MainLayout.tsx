import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar.tsx";
import "./MainLayout.css";
import TopBar from "../TopBar/TopBar.tsx";

const MainLayout = () => {
  return (
    <div className="">
      <NavBar />
      <TopBar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
