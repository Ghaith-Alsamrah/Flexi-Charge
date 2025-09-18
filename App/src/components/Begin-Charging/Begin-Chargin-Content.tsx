import Button from "../Button/Button";
import SelectCharger from "../SelectCharger/SelectCharger.tsx";
import { useEffect, useState } from "react";
import type { ChargingStationsResponse } from "../Typs.tsx";
import "./Begin-Chargin-Content.css";
import Overlay from "../Overlay/Overlay.tsx";

import { useNavigate } from "react-router-dom";

const API_URL =
  "https://ahmad-alhindy.github.io/mockapi/charging_stations.json";

const BeginChargingContent = () => {
  const [stations, setStations] = useState<ChargingStationsResponse | null>(
    null
  );
  const [ready, setReady] = useState(false);

  var loggedIn = true;

  function userIsReady() {
    setReady(true);
  }

  const navigate = useNavigate();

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
    <Overlay show={true}>
      <h5 className="normalText text-decoration-underline"> Begin Charging</h5>

      <div className="station-placeholder">
        <p className="station-id">{stations?.chargingStations[1].stationId}</p>
        <div className="station-info">
          <p>{stations?.chargingStations[1].address}</p>
          <p>{availableCount} available chargers</p>
          <p>Price: 3kr/kWh</p>
        </div>
      </div>
      <hr className="form-divider" />

      <SelectCharger items={stations?.chargingStations[1].chargers || []} />

      <hr className="form-divider" />

      <h5>Payment</h5>
      <div className="button-container-row">
        <Button
          className="card-button"
          text={"Card"}
          onClick={() => {
            userIsReady();
          }}
          style="primary"
          disabled={!loggedIn}
        />
        <Button
          className={loggedIn ? "card-button" : "card-button disabled-black"}
          text={"Invoice"}
          onClick={() => {
            userIsReady();
          }}
          style="primary"
          disabled={!loggedIn}
        />
      </div>

      <hr className="form-divider underline" />

      <div className="button-container-col">
        <Button
          className={ready ? "connect-button" : "connect-button disabled"}
          text={"Connect"}
          onClick={() => {
            if (ready) {
              navigate("/charging");
            }
          }}
          style="primary"
          disabled={!ready}
        />
        <div className="book-button-container">
          <Button
            className={
              loggedIn && ready ? "book-button" : "book-button disabled"
            }
            text={"Book Charger"}
            onClick={() => {
              console.log("I am clicked");
            }}
            style="primary"
            disabled={!loggedIn}
          />
          <p className="help-button">
            <i className="bx bx-info-circle"></i>
          </p>
        </div>
        <div
          className="mb-2 normalText warning"
          style={{ display: loggedIn ? "none" : "block" }}
        >
          Login required for reservation
        </div>
      </div>
    </Overlay>
  );
};

export default BeginChargingContent;
