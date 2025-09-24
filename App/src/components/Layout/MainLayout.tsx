import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar.tsx";
import "./MainLayout.css";

const MainLayout = () => {
  return (
    <div>
      <NavBar />
      <main style={{ marginTop: "9rem" }}>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
