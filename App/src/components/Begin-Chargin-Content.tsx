import Button from "./UI/Button";
import StationHolder from "./UI/StationHolder";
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

      <div className="select-charger">
        <p>Select charger:</p>
        <select className="list-of-charger" name="list-of-charger">
          {items.map((item, index) => (
            <option key={index} value={index + 1}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <hr className="underline" />

      <h5>Payment</h5>

      <div className="button-container-row">
        <Button className="button-card">Card</Button>
        <Button className="button-card">Invoice</Button>
      </div>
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
