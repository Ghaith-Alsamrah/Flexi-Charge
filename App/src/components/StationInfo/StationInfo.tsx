import type { ChargingStation } from "../../http";
import Button from "../Button/Button";
import "./StationInfo.css";
import SmallMapPin from "../../graphics/SmallMapPin";
import SelectCharger from "../SelectCharger/SelectCharger";

interface StationInfoProps {
  station: ChargingStation;
  stateOfStation: "available" | "reserved";
  className?: string;
}

const StationInfo = (props: StationInfoProps) => {
  const { station, stateOfStation, className } = props;

  const chargersAvailableCount = station.chargers.filter(
    (charger) => charger.status === "available"
  ).length;

  return (
    <div className={`${className}`}>
      <div className="whiteBG station-info-overlay">
        <div className="stationinfotext">
          {stateOfStation === "available" ? "Station Info" : "Reserved Charger"}
        </div>

        <div className="d-flex flex-row gap-5 align-items-start">
          <div className="idStyle">{station.stationId}</div>
          <div
            className={`normalText d-flex ${
              stateOfStation === "reserved" ? "gap-2" : ""
            } flex-column`}
          >
            <div>
              <SmallMapPin />
              {station.address}
            </div>
            <span className="text-start-edit">
              {stateOfStation === "available"
                ? `${chargersAvailableCount} Available Chargers `
                : `price: ${station.price}kr/kWh`}
            </span>
          </div>
        </div>
        <hr className="custom-divider" />
        {stateOfStation === "reserved" && (
          <SelectCharger
            text="Charger:"
            items={station.chargers || []}
            id={String(station.stationId)}
            onSelect={() => {}}
          />
        )}
        <Button
          text="Select Station"
          style="primary"
          onClick={() => {}}
          className={`w-100 ${stateOfStation === "reserved" ? "mt-3" : ""}`}
        />
      </div>
    </div>
  );
};

export default StationInfo;
