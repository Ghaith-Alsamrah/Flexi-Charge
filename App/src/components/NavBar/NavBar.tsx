import "./NavBar.css";
import LogoSideText from "../../assets/logoSideText";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();

  return (
    <div className="px-">
      <nav className="navbar fixed-top px-5">
        <div className="d-flex justify-content-between align-items-center w-100 px-3">
          <div className="nav-logo">{LogoSideText}</div>
          <ul className="navbar-nav d-flex flex-row align-items-center gap-5 mb-0 bigText">
            <li
              className="TextHoverEffect"
              onClick={() => navigate("/find-charger")}
            >
              Find charger
            </li>
            <li className="TextHoverEffect">About</li>
            <li>
              <Button text="My pages" style="secondary" onClick={() => {}} />
            </li>
          </ul>
        </div>
        <hr className="divider border-success  align-self-center justify-content-center mx-auto" />
      </nav>
    </div>
  );
};

export default NavBar;
