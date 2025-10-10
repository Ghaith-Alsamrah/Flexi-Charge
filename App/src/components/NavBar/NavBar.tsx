import "./NavBar.css";
import LogoSideText from "../../assets/logoSideText";
import Button from "../Button/Button";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../globalComponents/Authotication/AuthContext";
import LoginOverlay from "../LoginOverlay/LoginOverlay";

const NavBar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const navigation = useNavigate();
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setShowLogin(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div>
      <nav className="fixed-top px-5 bg-white">
        <div className="d-flex justify-content-between align-items-center w-100 px-3">
          <div className="nav-logo">{LogoSideText}</div>
          <ul className="navbar-nav d-flex flex-row align-items-center gap-5 mb-0 bigText">
            <li
              className="TextHoverEffect"
              onClick={() => navigate("findCharger/map")}
            >
              Find charger
            </li>
            <li
              className="TextHoverEffect"
              onClick={() => navigate("about-us")}
            >
              About us
            </li>

            <li className="position-relative">
              {isLoggedIn && (
                <>
                  <Button
                    text={
                      <Link
                        to="/my-pages"
                        className={
                          location.pathname === "/my-pages"
                            ? "myPagesLinkActive"
                            : "myPagesLink"
                        }
                      >
                        My Pages
                      </Link>
                    }
                    style="primary"
                    onClick={() => {
                      setDropdownOpen((prev) => !prev);
                    }}
                    className="dropdown-button fw-light"
                    icon={<i className="bx bx-caret-down"></i>}
                  />
                  {dropdownOpen && (
                    <div
                      ref={dropdownRef}
                      className="menue position-absolute text-white rounded mt-2"
                    >
                      <div
                        className="d-flex align-items-center mb-1"
                        style={{ fontSize: "2rem" }} // bigger text
                      >
                        My Pages
                        <span className="ms-2 px-1">
                          <i className="bx bx-caret-up"></i>
                        </span>
                      </div>

                      <div
                        className="dropdown-item-custom"
                        onClick={() => navigate("my-pages/profile")}
                      >
                        Profile
                      </div>
                      <div
                        className="dropdown-item-custom"
                        onClick={() => navigate("my-pages/invoices")}
                      >
                        Invoices
                      </div>
                      <div
                        className="dropdown-item-custom"
                        onClick={() => navigate("my-pages/user-history")}
                      >
                        Charging History
                      </div>
                      <div
                        className="dropdown-item-custom fw-bold"
                        onClick={() => {
                          localStorage.removeItem("token");
                          localStorage.removeItem("isLoggedIn");
                          setIsLoggedIn(false);
                          navigation("/");
                        }}
                      >
                        Log Out
                      </div>
                    </div>
                  )}{" "}
                </>
              )}
              {!isLoggedIn && (
                <Button
                  text="Log In"
                  style="primary"
                  onClick={() => setShowLogin(true)}
                  className="login-button"
                />
              )}
              {showLogin && (
                <LoginOverlay onClose={() => setShowLogin(false)} />
              )}
            </li>
          </ul>
        </div>
        <hr className="divider border-success align-self-center justify-content-center mx-auto" />
      </nav>
    </div>
  );
};

export default NavBar;
