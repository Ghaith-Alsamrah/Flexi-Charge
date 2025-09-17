import Button from "./smallComponent/Button";
import StationHolder from "./smallComponent/StationHolder";
import SelectCharger from "./smallComponent/SelectCharger";
import PaymentBox from "./smallComponent/Paymentbox";
import "./Begin-Chargin-Content.css";

const items = ["5160-01", "5160-2", "5160-3"]; // your array

const BeginChargingContent = () => {
  return (
    <>
      <h5 className="title"> Begin Charging</h5>

      <StationHolder className="station-placeholder">
        <p className="station-id">5160</p>
        <div className="station-info">
          <p>Jönköping Entré B </p>
          <p>3 available chargers</p>
          <p>Price: 3kr/kWh</p>
        </div>
      </StationHolder>
      <hr className="underline" />

      <SelectCharger items={items}></SelectCharger>

      <hr className="underline" />

      <PaymentBox></PaymentBox>
      
      <hr className="underline" />

      <div className="button-container-col">
        <Button className="connect-button">Connect</Button>

        <div className="book-button-container">
          <Button className="book-button">Book Charger</Button>
          <Button
            className="help-button"
            onClick={() => {
              console.log("I am clicked");
            }}
          >
            <i className="bx bx-info-circle"></i>
          </Button>
        </div>
      </div>
    </>
  );
};

export default BeginChargingContent;
