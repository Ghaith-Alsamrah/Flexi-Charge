import Button from "./smallComponent/Button";
import StationHolder from "./smallComponent/StationHolder";
import SelectCharger from "./smallComponent/SelectCharger";
import PaymentBox from "./smallComponent/Paymentbox";
import "./Begin-Chargin-Content.css";
import { useEffect, useState } from "react";
import type { ChargingStationsResponse } from "./httpRequest/types";

const API_URL =
  "https://ahmad-alhindy.github.io/mockapi/charging_stations.json";
const items = ["5160-01", "5160-2", "5160-3"]; // your array

const BeginChargingContent = () => {
  const [stations, setStations] = useState<ChargingStationsResponse | null>(
    null
  );

  const station = stations?.chargingStations[1];
  const availableCount =
    station?.chargers.filter((c) => c.status === "available").length || 0;

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data: ChargingStationsResponse) => setStations(data))
      .catch((err) => console.error("Failed to fetch stations:", err));
  }, []);

  console.log(stations);

  return (
    <>
      <h5 className="title"> Begin Charging</h5>

      <StationHolder className="station-placeholder">
        <p className="station-id">{stations?.chargingStations[1].stationId}</p>
        <div className="station-info">
          <p>{stations?.chargingStations[1].address}</p>
          <p>{availableCount} available chargers</p>
          <p>Price: 3kr/kWh</p>
        </div>
      </StationHolder>
      <hr className="underline" />

      <SelectCharger items={stations?.chargingStations[1].chargers || []} />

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
