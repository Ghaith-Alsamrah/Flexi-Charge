import { Outlet } from "react-router-dom";
import "./MainLayout.css";

const MyPagesLayout = () => {
  return (
    <div className="app-content">
      <h1 className="page-title">My Pages</h1>
      <div className="top-bar">
        <div className="top-bar-item-password active">Profile</div>
        <div className="top-bar-item-password">Invoices</div>
        <div className="top-bar-item-password">Charging History</div>
      </div>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MyPagesLayout;
