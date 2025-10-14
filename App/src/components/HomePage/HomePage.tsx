import startImage from "./startimage.png";
import "./HomePage.css";
import androidIcon from "./android.svg";
import appleIcon from "./apple.svg";
import { useAuth } from "../../globalComponents/Authotication/AuthContext";
import { useEffect } from "react";

const HomePage = () => {
  const { checkToken } = useAuth();

  useEffect(() => {
    const checkUserToken = async () => {
      await checkToken();
    };
    checkUserToken();
  }, [checkToken]);
  return (
    <div className="home-page">
      <div>
        <img src={startImage} alt="Start" />
      </div>
      <div className="right-block">
        <h1>Flexible Car Charging</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit, sed do
          eiusmod tempor <br /> incididunt ut labore et dolore magna aliqua.{" "}
          <br /> Ut enim ad minim veniam, quis nostrud
        </p>
        <div className="app-version">
          <h5>Download the app:</h5>
          <div className="store-buttons">
            <a href="https://www.apple.com/app-store/" className="store-button">
              <img src={appleIcon} alt="Apple" />
              App Store
            </a>
            <a href="https://play.google.com/store" className="store-button">
              <img src={androidIcon} alt="Android" />
              Google Play
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
