import GoogleMap from "./GoogleMap";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./Map.css";
import { mapPinGreen } from "./MapPins";
import Window from "../Window/Window";
import StationInfo from "../StationInfo/StationInfo";
import { createRoot } from "react-dom/client";
import type { ChargingStation } from "../../http";
import React from "react";

const Map = () => {
  const { stations } = useStations();
  const [selectedStation, setSelectedStation] =
    React.useState<ChargingStation | null>(null);
  const [showStationInfo, setShowStationInfo] = React.useState(false);
  const [stationState, setStationState] = React.useState<
    "available" | "reserved"
  >("available");
  // React component for marker content
  const MarkerContent = ({
    station,
    availableCount,
  }: {
    station: ChargingStation;
    availableCount: number;
  }) => (
    <div className="charging-marker">
      <div dangerouslySetInnerHTML={{ __html: mapPinGreen }} />
      <span className="marker-count">{availableCount}</span>
    </div>
  );

  const addStationsToMap = (
    map: google.maps.Map,
    MarkerClass: typeof google.maps.marker.AdvancedMarkerElement
  ) => {
    stations.forEach((station) => {
      const availableCount = station.chargers.filter(
        (c) => c.status === "available"
      ).length;

      const markerDiv = document.createElement("div");

      const root = createRoot(markerDiv);
      root.render(
        <MarkerContent station={station} availableCount={availableCount} />
      );

      markerDiv.onclick = () => {
        setSelectedStation(station);
        setShowStationInfo(true);
        setStationState(availableCount > 0 ? "available" : "reserved");
      };

      const marker = new MarkerClass({
        position: station.location,
        map,
        title: station.address,
        content: markerDiv,
      });
      console.log("Added marker for station:", marker);
    });
  };

  const handleCloseStationInfo = () => {
    setShowStationInfo(false);
    setSelectedStation(null);
  };

  return (
    <Window>
      {showStationInfo && selectedStation && (
        <div>
          <StationInfo
            station={selectedStation}
            stateOfStation={stationState}
          />
          <button className="close-btn" onClick={handleCloseStationInfo}>
            ×
          </button>
        </div>
      )}
      <div className="mapDiv">
        <GoogleMap
          apiKey="AIzaSyAI0ljBDq_BzBdZhKr8TqUAJ5GUVMqvGKw"
          onMapReady={({ map, AdvancedMarkerElement }) =>
            addStationsToMap(map, AdvancedMarkerElement)
          }
        />
      </div>
    </Window>
  );
};

export default Map;
