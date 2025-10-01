import "./Topbar.css";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../globalComponents/Authotication/AuthContext.tsx";

const TopBar = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="top-bar">
      <NavLink
        to={"/map"}
        className={({ isActive }) =>
          isActive ? "top-bar-item active" : "top-bar-item"
        }
      >
        Map
      </NavLink>
      <NavLink
        to={"/list"}
        className={({ isActive }) =>
          isActive ? "top-bar-item active" : "top-bar-item"
        }
      >
        List
      </NavLink>
      <NavLink
        to={"/code"}
        className={({ isActive }) =>
          isActive ? "top-bar-item active" : "top-bar-item"
        }
      >
        Code
      </NavLink>

      <NavLink
        to={"/bookings"}
        className={({ isActive }) =>
          isActive
            ? "top-bar-item active"
            : !isLoggedIn
            ? "top-bar-item disabled-booking"
            : "top-bar-item"
        }
        onClick={(e) => {
          if (!isLoggedIn) {
            e.preventDefault(); 
          }
        }}
      >
        Bookings
      </NavLink>
    </div>
  );
};

export default TopBar;
