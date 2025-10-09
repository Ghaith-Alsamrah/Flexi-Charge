import { Outlet } from "react-router-dom";
import "./MainLayout.css";
import { useLocation, useNavigate } from "react-router-dom";

const MyPagesLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="app-content">
      <h1 className="page-title">My Pages</h1>
      <div className="top-bar">
        <div
          className={`top-bar-item-password ${
            location.pathname === "/my-pages/profile" ? "active" : ""
          }`}
          onClick={() => navigate("/my-pages/profile")}
        >
          Profile
        </div>
        <div
          className={`top-bar-item-password ${
            location.pathname === "/my-pages/invoices" ? "active" : ""
          }`}
          onClick={() => {
            navigate("invoices");
          }}
        >
          Invoices
        </div>
        <div
          className={`top-bar-item-password ${
            location.pathname === "/my-pages/user-history"
              ? "active"
              : ""
          }`}
          onClick={() => {
            navigate("user-history");
          }}
        >
          Charging History
        </div>
      </div>
      <main className="">
        <Outlet />
      </main>
    </div>
  );
};

export default MyPagesLayout;
