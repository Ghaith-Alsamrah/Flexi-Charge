import React, { useState } from "react";
import BeginChargingContent from "../Begin-Charging/Begin-Charging";
import BeginCharging from "../Begin-Charging/Begin-Charging";
import CardPayment from "../CardPayment/CardPayment";
import ChargingInProgress from "../ChargingInProgress/ChargingInProgress";

type OverlayProps = {
  show: boolean;
  defaultContent: string;
  onClose?: () => void;
};


const Overlay: React.FC<OverlayProps> = ({ show , defaultContent}) => {
  if (!show) return null;
const [content, setShowContent] = useState(defaultContent);

  function showContent(content: string) {
    setShowContent(content);
  }

  return (
    <div
      className="modal show d-block"
      tabIndex={-1}
      style={{
        backgroundColor: "rgba(220, 220, 220, 0.3)",
        position: "absolute",
        borderRadius: "1rem",
      }}
    >
      <div
        className="modal-dialog"
        style={{ maxWidth: "17rem", marginTop: "10rem" }}
      >
        <div className="overlay-style" style={{ pointerEvents: "auto" }}>
          <div tabIndex={1000}>
            {content === "beginCharging" ? (
                <BeginCharging showContent={showContent} />

            ) : content === "chargingInProgress" ? (
              <ChargingInProgress />
            ) : content === "cardPayment" ? (
              <CardPayment />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
