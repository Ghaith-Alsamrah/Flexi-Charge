import Button from "../Button/Button"; // Import reusable Button component
import SelectCharger from "../SelectCharger/SelectCharger"; // Import charger selection component
import {useEffect, useState } from "react"; // React hooks for state and side effects
import type { ChargingStationsResponse } from "../Typs"; // Type definition for API response
import Overlay from "../Overlay/Overlay"; // Overlay component for modal-like UI
import "./Begin-Charging.css"; // Import component CSS

import { useNavigate } from "react-router-dom"; // Hook to programmatically navigate between routes

const API_URL =
  "https://ahmad-alhindy.github.io/mockapi/charging_stations.json"; // API endpoint for fetching charging stations

const BeginChargingContent = () => {
  // State for storing charging stations data
  const [stations, setStations] = useState<ChargingStationsResponse | null>(
    null
  );

  // State to track what the user has selected (charger & payment method)
  const [userHasSelected, setUserHasSelected] = useState({
    selectedCharger: null as string | null,
    selectedPayment: null as "card" | "invoice" | null,
    selectedBook: false,
  });

  // Function to set the selected charger
  function setSelectedCharger(chargerId: string) {
    setUserHasSelected((prev) => ({ ...prev, selectedCharger: chargerId }));
  }

  // Function to set the selected payment method
  function setSelectedPayment(paymentMethod: "card" | "invoice") {
    setUserHasSelected((prev) => ({ ...prev, selectedPayment: paymentMethod }));
  }

  // function to set the book button state
  function setSelectedBook(book: boolean) {
    setUserHasSelected((prev) => ({
      ...prev,
      selectedBook: book,
    }));
  }

  var loggedIn = true; // Placeholder for login state

  const navigate = useNavigate(); // Initialize navigate function for routing

  const station = stations?.chargingStations[1]; // Pick the second station from the list
  const availableCount =
    station?.chargers.filter((c) => c.status === "available").length || 0; // Count available chargers

  // Boolean to check if the user has completed selections
  const ready =
    userHasSelected.selectedCharger !== null &&
    userHasSelected.selectedPayment !== null;

  // Fetch charging stations from API on component mount
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data: ChargingStationsResponse) => setStations(data))
      .catch((err) => console.error("Failed to fetch stations:", err));
  }, []);

  console.log(stations); // Debug: log stations data

  return (
    <Overlay show={true}>
      {/* Wrap content in an Overlay modal */}
      <h5 className="normalText text-decoration-underline"> Begin Charging</h5>
      <div className="station-placeholder">
        <p className="station-id">{stations?.chargingStations[1].stationId}</p>
        <div className="station-info">
          <p>{stations?.chargingStations[1].address}</p>
          <p>{availableCount} available chargers</p>
          <p>Price: 3kr/kWh</p>
        </div>
      </div>
      <hr className="form-divider underline" />
      {/* Select charger component */}
      <SelectCharger
        items={stations?.chargingStations[1].chargers || []}
        id={String(stations?.chargingStations[1].stationId)}
        onSelect={(chargerId: string) => setSelectedCharger(chargerId)}
      />
      <hr className="form-divider underline" />
      <h5>Payment</h5>
      <div className="button-container-row">
        {/* Card payment button */}
        <Button
          className={`card-button ${
            userHasSelected.selectedPayment === "card" ? "active" : ""
          }`}
          text={"Card"}
          onClick={() => {
            setSelectedPayment("card");
          }}
          style="primary"
        />
        {/* Invoice payment button */}
        <Button
          className={`card-button   ${
            !loggedIn
              ? "disabled-black"
              : userHasSelected.selectedPayment === "invoice"
              ? "active"
              : ""
          }`}
          text={"Invoice"}
          onClick={() => {
            setSelectedPayment("invoice");
          }}
          style="primary"
          disabled={!loggedIn}
        />
      </div>
      <hr className="form-divider underline" />
      <div className="button-container-col">
        {/* Connect button */}
        <Button
          className={
            userHasSelected.selectedBook
              ? "connect-button disappear"
              : ready
              ? "connect-button"
              : "connect-button disabled"
          }
          text={"Connect"}
          onClick={() => {
            if (ready) {
              navigate("/charging"); // Navigate to charging page
            }
          }}
          style="primary"
          disabled={!ready}
        />
        <div className="book-button-container">
          {/* Book charger button */}
          <Button
            className={
              loggedIn && ready ? "book-button" : "book-button disabled"
            }
            text={"Book Charger"}
            onClick={() => {
              console.log("Charger booked");
              setSelectedBook(true);
            }}
            style="primary"
            disabled={!loggedIn || !ready}
          />
          <div className="help-button">
            <i className="bx bx-info-circle"></i>
            <div className="tooltip">
              You have 60 seconds to connect to the charger after you reserved
              it
            </div>
          </div>
        </div>
        {/* Warning message for login */}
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

export default BeginChargingContent; // Export component
