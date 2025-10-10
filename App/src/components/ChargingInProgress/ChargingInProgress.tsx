import { useEffect, useState } from "react";
import mapPin from "../../graphics/SmallMapPin";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import type { ChargingStation } from "../BackEnd/http";
import { useChargingStatus, useUserStopCharging } from "../BackEnd/Charging";
import type { ChargingStatus } from "../BackEnd/Charging";

interface ChargingCircleProps {
  progress: number;
}
1;

const chargingStatusExample: ChargingStatus = {
  message: "Charging session is currently active",
  responseObject: {
    id: "session_12345",
    chargerId: "charger_abc789",
    station: {
      id: "station_001",
      name: "Downtown Charging Station",
    },
    startTime: "2025-10-09T14:30:00Z",
    kwhCharged: 15.5,
    chargingSpeedKw: 22.0,
    timeRemainingSec: 3600,
    batteryPercent: 65,
    status: "RUNNING",
  },
  statusCode: 200,
};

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

type ChargingInProgressProps = {
  station: ChargingStation;
};

const ChargingInProgress = (props: ChargingInProgressProps) => {
  if (!props.station) {
    throw new Error("Station prop is required for ChargingInProgress.");
  }

  const apiIsNotAvailable = true;

  const station = props.station;

  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [Charging, setCharging] = useState(true);
  const getChargingStatus = useChargingStatus();
  const [status, setStatus] = useState<ChargingStatus | null>(null);
  const [speed, setSpeed] = useState(0);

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

  //_______________________________________________________________ here I choose what data to use once the component loads ________________________________________________
  useEffect(() => {
    if (!apiIsNotAvailable) {
      (async () => {
        const statusFromApi = await getChargingStatus();
        setStatus(statusFromApi);
        console.log("status from api", statusFromApi);
      })();
    } else {
      setStatus(chargingStatusExample);
      console.log("using example status", chargingStatusExample);
    }
  }, []);
  // ___________________________________________________________________________________________________________________________________________________________________________

  //______________________________________________________________________________ start the step from the status ______________________________________________________________
  useEffect(() => {
    if (status) {
      setProgress(status.responseObject.batteryPercent);
      setSpeed(status.responseObject.chargingSpeedKw);
    }
  }, [status]);

  //__________________________________________________________________________________________________________________________________________________________________________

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
        <div className="normalText">5.72kWh at {speed}kWh</div>
        <div className="normalText pb-3">
          {mapPin()} {station.address}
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
          onClick={() => {
            navigate("/findCharger/map");
          }}
          style={Charging ? "danger" : "primary"}
        />
      </div>

      {/* <div> The prove that end 2 end is working{response}</div> */}
    </>
  );
};

export default ChargingInProgress;
