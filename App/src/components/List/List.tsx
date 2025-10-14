import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./List.css";
import Window from "../Window/Window";
import logoGreenSmall from "../../assets/logoGreenSmall";
import type { ChargingStation } from "../BackEnd/http";
import Overlay from "../Overlay/Overlay";
import { useState, useRef, useEffect } from "react";

const List = () => {
  const { stations, refreshStations } = useStations();

  const [showStation, setShowStation] = useState(false);
  const [clickedStation, setClickedStation] = useState<
    ChargingStation | undefined
  >(undefined);
  const windowRef = useRef<HTMLDivElement>(null);

  const handleStationClick = (station: ChargingStation) => {
    // Scroll to top of the window
    if (windowRef.current) {
      windowRef.current.scrollTop = 0;
    }

    // Show overlay
    setShowStation(true);
    setClickedStation(station);
  };

  const handleCloseOverlay = () => {
    setShowStation(false);
    setClickedStation(undefined);
  };

  // ************************************** Use effect section ************************************************
  useEffect(() => {
    refreshStations();
  }, []);

  return (
    <Window
      ref={windowRef}
      style={{ overflowY: showStation ? "hidden" : "auto" }}
    >
      <Overlay
        show={showStation}
        defaultContent="beginCharging"
        onClose={handleCloseOverlay}
        station={clickedStation}
        callingPage="list"
      />
      <div className="">
        <div className="d-flex flex-column listPadding">
          {stations.map((station) => (
            // ************************************** One station dev ************************************************
            <div
              key={station.stationId}
              className="d-flex flex-row py-2 px-3 justify-content-between bigText borderList mb-3 bg-white onHoverEffect"
              onClick={() => handleStationClick(station)}
            >
              <div className="d-flex flex-column justify-content-start align-items-start">
                <div className="d-flex align-items-center">
                  <span className="small-logo align-self-start">
                    {logoGreenSmall}
                  </span>
                  {station.address}
                </div>
                <div className="text-start listBoldText">
                  {station.availableChargers}
                  <span> available chargers</span>
                </div>
              </div>
              <div className="id-station">{station.stationId}</div>
            </div>
            // **********************************************************************************************************
          ))}
        </div>
      </div>
    </Window>
  );
};

export default List;
