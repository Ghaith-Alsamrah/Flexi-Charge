import { useEffect, useState } from "react";
import mapPin from "../../graphics/SmallMapPin";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import { stopChargingSession } from "../BackEnd/http";

interface ChargingCircleProps {
  progress: number;
}

const SvgProgressCircle = (props: ChargingCircleProps) => {
  const circumference = 2 * Math.PI * 90;
  const offset = circumference * (1 - props.progress / 100);

  return (
    <svg
      width="200"
      height="200"
      viewBox="-25 -25 250 250"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: "rotate(-90deg)" }}
    >
      <circle
        r="90"
        cx="100"
        cy="100"
        fill="transparent"
        stroke="#e0e0e0"
        strokeWidth="16px"
      ></circle>
      <circle
        r="90"
        cx="100"
        cy="100"
        stroke="#244826"
        strokeWidth="16px"
        strokeLinecap="round"
        strokeDashoffset={offset}
        fill="transparent"
        strokeDasharray={`${circumference}px`}
      ></circle>
    </svg>
  );
};

const ChargingInProgress = () => {
  const carBatteryLevel = 90; // Example battery level that we will later take from the api.
  const navigate = useNavigate();
  const [progress, setProgress] = useState(carBatteryLevel);
  const [Charging, setCharging] = useState(true);
  const [response, setResponse] = useState("");

  const startCharging = () => {
    if (progress < 100) {
      setTimeout(() => {
        setProgress((prev) => prev + 1);
      }, 1000);
    }
    if (progress >= 100) {
      setCharging(false);
    }
  };

  useEffect(() => {
    if (Charging) {
      startCharging();
    }
  }, [progress]);

  return (
    <>
      <div
        style={{ fontWeight: "bold", color: "#244826" }}
        className="text-center"
      >
        <div className="normalText">
          {Charging ? "Charging In Progress" : "Charging Stopped"}
        </div>
        {/**************** The div that contains the circle *************/}
        <div className="position-relative d-flex justify-content-center align-items-center">
          <SvgProgressCircle progress={progress} />
          <span
            className="position-absolute top-50 start-50 translate-middle"
            style={{ fontSize: "2rem", fontWeight: "500", color: "#668960" }}
          >
            {progress}%
          </span>
        </div>
        {/************************************/}
        <div className="boldGreenText pb-3">
          {Charging
            ? "1hr 21min until full"
            : progress === 100
            ? "Fully Charged"
            : "Charging Stopped"}
        </div>
        <div className="normalText">5.72kWh at 3kWh</div>
        <div className="normalText pb-3">
          {mapPin()} Asecs Entré B , Jönköping
        </div>
        {/**************** invoice *************/}
        <div
          className="p-1 mb-2 rounded-3"
          style={{
            background: "var(--green3)",
            display: Charging ? "none" : "block",
          }}
        >
          <div className="normalText">You have been Charged</div>
          <div>145 kr</div>
          <div className="normalText">on your monthly invoice</div>
        </div>
        {/************************************/}
        <Button
          text={Charging ? "Stop Charging" : "Close"}
          onClick={
            Charging
              ? async () => {
                  //_________________________________________________ When stopping charging __________________________________________________
                  try {
                    const sessionID = "11";
                    setCharging(false);
                    console.log("Stopping charging session...");
                    const response = await stopChargingSession(sessionID);
                    setResponse(JSON.stringify(response));
                    console.log("The response from stop session", response);
                  } catch (error) {
                    console.error("Error stopping session:", error);
                    setResponse(
                      `Error: ${
                        error instanceof Error ? error.message : "Unknown error"
                      }`
                    );
                  }
                }
              : //___________________________________________________________________________________________________________________________
                () => navigate("/findCharger/map")
          }
          style={Charging ? "danger" : "primary"}
        />
      </div>

      <div> The prove that end 2 end is working{response}</div>
    </>
  );
};

export default ChargingInProgress;
