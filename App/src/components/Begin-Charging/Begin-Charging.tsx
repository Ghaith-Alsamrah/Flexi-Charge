import Button from "../Button/Button"; // Import reusable Button component
import SelectCharger from "../SelectCharger/SelectCharger"; // Import charger selection component
import { useState } from "react"; // React hooks for state
import "./Begin-Charging.css"; // Import component CSS
import type { ChargingStation } from "../BackEnd/http"; // Import types
import mapPin from "../../graphics/SmallMapPin";
import { useAuth } from "../../globalComponents/Authotication/AuthContext";
import DateTimePicker from "./Date and time/DateAndTime";
import { useNavigate } from "react-router-dom";

import DateTimeInput from "./Date and time/DateTimeInput";
import { useUserStartCharging } from "../BackEnd/Charging";
import type { Session } from "../BackEnd/Charging";

type BeginChargingProps = {
  showContent: (content: string) => void;
  station: ChargingStation;
  reservedCharger?: string | null;
  callingPage: string;
};

const BeginCharging = (props: BeginChargingProps) => {
  const { isLoggedIn } = useAuth();
  const { station, reservedCharger = null } = props;
  const startCharging = useUserStartCharging();

  const navigate = useNavigate();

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

  // Count available chargers using props.station
  const availableCount =
    station?.chargers.filter((c) => c.status === "available").length || 0;

  // Boolean to check if the user has completed selections
  const ready =
    (userHasSelected.selectedCharger !== null || reservedCharger !== null) &&
    userHasSelected.selectedPayment !== null;

  // Early return if no station is provided
  if (!station) {
    return <div>No station data available</div>;
  }

  return (
    <>
      {/* Wrap content in an Overlay modal */}
      {reservedCharger ? (
        <h5 className="normalText text-decoration-underline">
          Reserved Charer
        </h5>
      ) : userHasSelected.selectedBook ? (
        <h5 className="normalText text-decoration-underline">Book Charger</h5>
      ) : (
        <h5 className="normalText text-decoration-underline">Begin Charging</h5>
      )}
      <div className="station-placeholder">
        <p className="station-id">{station.stationId}</p>
        <div className="station-info">
          <p>
            {mapPin()} {station.address}
          </p>
          <p>{availableCount} available chargers</p>
          <p>Price: {station.pricePerKwh}kr/kWh</p>
        </div>
      </div>
      <hr className="form-divider underline" />

      {/*--------------------------------------------------------------------------------------------------------*/}
      {/* Select charger component */}
      <SelectCharger
        reservedCharger={reservedCharger}
        items={station.chargers || []}
        text="Select charger:"
        onSelect={(chargerId: string) => setSelectedCharger(chargerId)}
      />

      {userHasSelected.selectedBook ? (
        <>
          <DateTimeInput />
          <DateTimePicker />
        </>
      ) : null}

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
          style="none"
        />

        {/* Invoice payment button */}
        <Button
          className={`card-button   ${
            !isLoggedIn
              ? "disabled-black"
              : userHasSelected.selectedPayment === "invoice"
              ? "active"
              : ""
          }`}
          text={"Invoice"}
          onClick={() => {
            setSelectedPayment("invoice");
          }}
          style="none"
          disabled={!isLoggedIn}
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
          // ___________________________________________________________________________________________________ Handle the connect button ________________________________________________
          onClick={async () => {
            const chargerId = userHasSelected.selectedCharger;
            console.log("XD xd Xd", userHasSelected.selectedCharger);
            if (userHasSelected.selectedPayment === "invoice") {
              const newSession: Session = {
                sessionId: userHasSelected.selectedCharger!,
              };
              startCharging(newSession);
              navigate(`/findCharger/start/${chargerId}`, {
                state: {
                  previousPage: props.callingPage,
                  station: station,
                  paymentMethod: "invoice",
                },
              });
            } else {
              navigate(`/findCharger/cardPayment`, {
                state: {
                  previousPage: props.callingPage,
                  station: station,
                  paymentMethod: "card",
                },
              });
            }
          }}
          // _____________________________________________________________________________________________________________________________________________________________________________
          style="primary"
          disabled={!ready}
        />
        {!reservedCharger && (
          <>
            <div className="book-button-container">
              {/* Book charger button */}
              <Button
                className={
                  isLoggedIn && ready ? "book-button" : "book-button disabled"
                }
                text={"Book Charger"}
                onClick={() => {
                  console.log("Charger booked");
                  setSelectedBook(true);
                }}
                style="primary"
                disabled={!isLoggedIn || !ready}
              />
              <div className="help-button">
                <i className="bx bx-info-circle"></i>
                <div className="tooltip">
                  You have 60 seconds to connect to the charger after you
                  reserved it
                </div>
              </div>
            </div>
            <div
              className="mb-2 normalText warning"
              style={{ display: isLoggedIn ? "none" : "block" }}
            >
              Login required for reservation
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default BeginCharging; // Export component
