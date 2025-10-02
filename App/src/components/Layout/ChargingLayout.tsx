import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import TopBar from "../TopBar/TopBar.tsx";

const ChargingLayout = () => {
  return (
    <div className="app-content">
      <TopBar />

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default ChargingLayout;
