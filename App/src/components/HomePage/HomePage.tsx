import startImage from "./startimage.png";
import "./HomePage.css";
const HomePage = () => {
  return (
    <div className="home-page">
      <div>
        <img src={startImage} alt="Start" />
      </div>
      <div>
        <p>Flexible Car Charging</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud
        </p>
      </div>
    </div>
  );
};


export default HomePage;