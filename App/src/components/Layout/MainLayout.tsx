import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar.tsx";
import "./MainLayout.css";

const MainLayout = () => {
  return (
    <div className="app-content">
      <NavBar />
      <main className="main-content ">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
