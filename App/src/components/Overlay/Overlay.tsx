import React, { useEffect, useState } from "react";
import BeginCharging from "../Begin-Charging/Begin-Charging";
import CardPayment from "../CardPayment/CardPayment";
import ChargingInProgress from "../ChargingInProgress/ChargingInProgress";
import "./Overlay.css";
import type { ChargingStation } from "../BackEnd/http";

// -------------------------------------------------------------------------------------------------------------------------------------------------------
type OverlayProps = {
  show: boolean;
  defaultContent: string;
  onClose?: () => void;
  station?: ChargingStation;
  reservedCharger?: string | null;
  callingPage: string;
};

const Overlay: React.FC<OverlayProps> = (props: OverlayProps) => {
  if (!props.show) return null;
  const [content, setShowContent] = useState(props.defaultContent);

  if (props.station === undefined || props.station === null) {
    throw new Error("Station prop is required when showing the Overlay.");
  }

  const closeOverlay = () => {
    props.onClose?.();
  };

  function showContent(content: string) {
    setShowContent(content);
  }

  useEffect(() => {
    console.log(`${props.station}`);
  }, [props.station]);

  return (
    <div
      tabIndex={-1}
      style={{
        backgroundColor: "rgba(220, 220, 220, 0.5)",
        borderRadius: "1rem",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10,
      }}
    >
      <div className="CloseButton" onClick={closeOverlay}>
        x
      </div>
      <div className="centeredBoxInRelative fixedSize">
        <div className="overlay-style" style={{ pointerEvents: "auto" }}>
          <div tabIndex={1000}>
            {content === "beginCharging" ? (
              <BeginCharging
                callingPage={props.callingPage}
                showContent={showContent}
                station={props.station}
                reservedCharger={props.reservedCharger}
              />
            ) : content === "chargingInProgress" ? (
              <ChargingInProgress station={props.station} />
            ) : content === "cardPayment" ? (
              <CardPayment showContent={showContent} />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;
