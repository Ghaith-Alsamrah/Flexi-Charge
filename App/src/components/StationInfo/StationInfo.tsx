import type { ChargingStation } from "../../http";
import Button from "../Button/Button";
import "./StationInfo.css";
import SmallMapPin from "../../graphics/SmallMapPin";
import SelectCharger from "../SelectCharger/SelectCharger";

interface StationInfoProps {
  station: ChargingStation;
  stateOfStation: "available" | "reserved" | "notAvailable";
  className?: string;
  handleClose?: () => void;
  reservedCharger?: string;
  handleStationClick?: () => void;
}

const StationInfo = (props: StationInfoProps) => {
  const {
    station,
    stateOfStation,
    className,
    handleClose,
    reservedCharger,
    handleStationClick = () => {},
  } = props;

  const chargersAvailableCount = station.chargers.filter(
    (charger) => charger.status === "available"
  ).length;

  return (
    <>
      <div className={`${className}`}>
        <div className="whiteBG station-info-overlay">
          <div className="d-flex justify-content-center align-items-center">
            <div className="stationTitleText ">
              {stateOfStation === "available"
                ? "Station Info"
                : stateOfStation === "reserved"
                ? "Reserved Charger"
                : "Station Unavailable"}
            </div>
          </div>

          {stateOfStation === "notAvailable" ? (
            <div className="text-center p-1">
              <div className="mb-3 normalText smallText nowrap">
                No chargers available
              </div>
              <Button
                text="Close"
                style="primary"
                onClick={() => handleClose?.()}
                className="w-100"
              />
            </div>
          ) : (
            <>
              <div className="d-flex flex-row gap-3 align-items-start ">
                <div className="idStyle">{station.stationId}</div>
                <div
                  className={`normalText d-flex   ${
                    stateOfStation === "reserved" ? "gap-2" : ""
                  } flex-column`}
                >
                  <div className="d-inline-flex align-items-center gap-2">
                    <div className="align-self-start text-start-edit">
                      <SmallMapPin />
                    </div>
                    <div className="align-self-center text-start-edit">
                      {station.address}
                    </div>
                  </div>
                  <span className="text-start-edit">
                    {stateOfStation === "available"
                      ? `${chargersAvailableCount} Available Chargers `
                      : `price: ${station.price}kr/kWh`}
                  </span>
                </div>
              </div>
              {stateOfStation === "reserved" && (
                <hr className="custom-divider" />
              )}
              {stateOfStation === "reserved" && (
                <SelectCharger
                  className="mb-2 "
                  reservedCharger={reservedCharger}
                  text="Charger:"
                  items={station.chargers || []}
                  id={String(station.stationId)}
                  onSelect={() => {
                    handleStationClick();
                    handleClose?.();
                  }}
                />
              )}
              <Button
                text="Select Station"
                style="primary"
                onClick={() => {
                  handleStationClick();
                  handleClose?.();
                }}
                className={`w-100 ${
                  stateOfStation === "reserved" ? "" : "mt-2"
                }`}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default StationInfo;
