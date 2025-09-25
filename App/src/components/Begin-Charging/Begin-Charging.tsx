import Button from "../Button/Button"; // Import reusable Button component
import SelectCharger from "../SelectCharger/SelectCharger"; // Import charger selection component
import { useEffect, useState, type JSX } from "react"; // React hooks for state and side effects
import Overlay from "../Overlay/Overlay"; // Overlay component for modal-like UI
import "./Begin-Charging.css"; // Import component CSS
import type { ChargingStationsResponse } from "../../http"; // Import types and API functions
import { fetchChargingStations } from "../../http";
import { useNavigate } from "react-router-dom"; // Hook to programmatically navigate between routes
import mapPin from "../../graphics/SmallMapPin";

type BeginChargingProps = {
  showContent: (content: string) => void;
};

const BeginChargingContent = ({ showContent }: BeginChargingProps) => {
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

  const station = stations?.chargingStations[0];
  const availableCount =
    station?.chargers.filter((c) => c.status === "available").length || 0; // Count available chargers

  // Boolean to check if the user has completed selections
  const ready =
    userHasSelected.selectedCharger !== null &&
    userHasSelected.selectedPayment !== null;

  // Fetch charging stations from API on component mount
  useEffect(() => {
    fetchChargingStations().then((data) => setStations(data));
  }, []);

  console.log(stations); // Debug: log stations data

  return (
    <>
      {/* Wrap content in an Overlay modal */}
      <h5 className="normalText text-decoration-underline"> Begin Charging</h5>
      <div className="station-placeholder">
        <p className="station-id">{stations?.chargingStations[0].stationId}</p>
        <div className="station-info">
          <p>
            {mapPin()} {stations?.chargingStations[0].address}
          </p>
          <p>{availableCount} available chargers</p>
          <p>Price: {stations?.chargingStations[0].price}kr/kWh</p>
        </div>
      </div>
      <hr className="form-divider underline" />

      {/*--------------------------------------------------------------------------------------------------------*/}
      {/* Select charger component */}
      <SelectCharger
        items={stations?.chargingStations[0].chargers || []}
        id={String(stations?.chargingStations[0].stationId)}
        onSelect={(chargerId: string) => setSelectedCharger(chargerId)}
      />
      <hr className="form-divider underline" />
      {/*--------------------------------------------------------------------------------------------------------*/}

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

      {/*--------------------------------------------------------------------------------------------------------*/}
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
            if (userHasSelected.selectedPayment === "invoice") {
              showContent("chargingInProgress") // Start charging process
            }
            else {
              showContent("cardPayment"); // Navigate to car payment page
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
    </>
  );
};

export default BeginChargingContent; // Export component
