import { useEffect, useState } from "react";
import mapPin from "../../graphics/smallMapPin.tsx";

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
        stroke-width="16px"
      ></circle>
      <circle
        r="90"
        cx="100"
        cy="100"
        stroke="#244826"
        stroke-width="16px"
        stroke-linecap="round"
        stroke-dashoffset={offset}
        fill="transparent"
        stroke-dasharray={`${circumference}px`}
      ></circle>
    </svg>
  );
};

const ChargingInProgress = () => {
  const carBatteryLevel = 20; // Example battery level that we will later take from the api.

  const [progress, setProgress] = useState(carBatteryLevel);

  const [timeToFullCharge, setTimeToFullCharge] = useState(100 - progress);

  const startCharging = () => {
    if (progress < 100) {
      setTimeout(() => {
        setProgress((prev) => prev + 1);
      }, 1000);
    }
  };

  const startCounting = () => {
    if (progress < 100) {
      setTimeToFullCharge((prev) => prev - 1);
    }
  };

  useEffect(() => {
    startCharging();
    startCounting();
  }, [progress]);

  return (
    <div
      style={{ fontWeight: "bold", color: "#244826" }}
      className="text-center"
    >
      <p className="normalText">
        {progress >= 100 ? "Charging Complete" : "Charging In Progress"}
      </p>
      {/**************** The div that contains the circle *************/}
      <div
        className="position-relative d-flex justify-content-center align-items-center"
        style={{ width: "200px", height: "200px" }}
      >
        <SvgProgressCircle progress={progress} />
        <span
          className="position-absolute top-50 start-50 translate-middle"
          style={{ fontSize: "2rem", fontWeight: "500", color: "#668960" }}
        >
          {progress}%
        </span>
      </div>
      {/************************************/}

      <div className="boldGreenText pb-3">1hr 21min until full</div>
      <div className="normalText">5.72kWh at 3kWh</div>
      <div className="normalText">{mapPin()} Asecs Entré B , Jönköping</div>

      <div className="d-flex flex-column align-items-center"></div>
    </div>
  );
};

export default ChargingInProgress;
