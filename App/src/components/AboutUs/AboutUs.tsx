import AboutUsImage from "./aboutus.png";
import "./AboutUs.css";


const AboutUs = () => {

    return (
        <div >
            <img src={AboutUsImage} alt="aboutus" className="aboutusImage" />

            <div className="header">
                <h1>About us</h1>
            </div>
            <div className="text">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor<br />
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud <br />
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor <br />
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis <br />
                    nostrudLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod <br />
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                </p>

            </div>
        </div>
    );
};
export default AboutUs