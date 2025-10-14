import React, { useState } from "react";
import Button from "../Button/Button.tsx";
import { useLocation, useNavigate } from "react-router-dom";
import type { Session } from "../BackEnd/Charging.ts";
import { useUserStartCharging } from "../BackEnd/Charging.ts";

type cardPaymentProps = {
  showContent?: (content: string) => void;
};

const CardPayment: React.FC<cardPaymentProps> = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;
  const station = state?.station;
  const stationId = station?.id;
  const startCharging = useUserStartCharging();

  return (
    <div
      className="card-container d-flex flex-column align-items-center w-100"
      style={{ maxWidth: "320px" }}
    >
      <div className="normalText text-decoration-underline pb-2">
        Card Payment
      </div>
      <div className="boldGreenText pb-2">Fill in your card details</div>

      <div className="w-100">
        <div className="mb-3">
          <label className="normalText2 text-start mb-1 w-100">
            Card number
          </label>
          <input
            className="custom-input text-center w-100 text-dark"
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            style={{ minWidth: "0", width: "100%" }}
          />
        </div>

        <div className="mb-3">
          <label className="normalText2 text-start mb-1 w-100">
            Expiry Date
          </label>
          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              placeholder="MM"
              maxLength={2}
              value={expiryMonth}
              onChange={(e) => setExpiryMonth(e.target.value)}
              className="custom-input text-center flex-grow-1 text-dark"
              style={{ minWidth: "0", width: "3.5em" }}
            />
            <span>/</span>
            <input
              type="text"
              placeholder="YY"
              maxLength={2}
              value={expiryYear}
              onChange={(e) => setExpiryYear(e.target.value)}
              className="custom-input text-center flex-grow-1 text-dark"
              style={{ minWidth: "0", width: "3.5em" }}
            />
          </div>
        </div>

        <div className="mb-3 text-start">
          <label className="normalText2 text-start mb-1 w-100">
            Security code
          </label>
          <input
            type="password"
            placeholder="CSV*"
            maxLength={4}
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            className="custom-input text-center w-100 text-dark"
            style={{ minWidth: "0", maxWidth: "50%" }}
          />
        </div>

        <hr className="form-divider" style={{ borderColor: "var(--green1)" }} />

        <Button
          text="confirm"
          onClick={() => {
            console.log("Confirm button clicked");
            console.log("Station ID From card payment:", stationId);

            const newSession: Session = {
              sessionId: stationId,
            };
            startCharging(newSession);

            navigate(`/findCharger/start/${stationId}`, {
              state: {
                previousPage: state?.previousPage,
                station: station,
                paymentMethod: "invoice",
                cardDetails: {
                  number: cardNumber,
                  expiryDate: `${expiryMonth}/${expiryYear}`,
                  csv: cvv,
                },
              },
            });
          }}
          style="primary"
        />
      </div>
    </div>
  );
};

export default CardPayment;
