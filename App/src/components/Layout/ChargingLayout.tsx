import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import TopBar from "../TopBar/TopBar.tsx";
import Window from "../Window/Window.tsx";

const ChargingLayout = () => {
  return (
    <div className="app-content">
      <TopBar />
      <Window>
        <main>
          <Outlet />
        </main>
      </Window>
    </div>
  );
};

export default ChargingLayout;
