import "./NavBar.css";
import LogoSideText from "../../assets/logoSideText";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import React from "react";

const NavBar = () => {
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled(scrolled);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`navbar w-100 ${
        isScrolled ? "navbar-hidden" : "navbar-visible"
      }`}
    >
      <nav className="fixed-top px-5 bg-white">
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
        <hr className="divider border-success align-self-center justify-content-center mx-auto" />
      </nav>
    </div>
  );
};

export default NavBar;
