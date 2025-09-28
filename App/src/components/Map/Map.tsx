import GoogleMap from "./GoogleMap";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./Map.css";
import {
  mapPinGreen,
  mapPinIsActive,
  mapPinRed,
  mapPinReserved,
} from "./MapPins";
import Window from "../Window/Window";
import StationInfo from "../StationInfo/StationInfo";
import { createRoot } from "react-dom/client";
import type { ChargingStation } from "../../http";
import React, { useState } from "react";
import Overlay from "../Overlay/Overlay";

const Map = () => {
  const [showStation, setShowStation] = useState(false);
  const { stations } = useStations();
  const [selectedStation, setSelectedStation] =
    React.useState<ChargingStation | null>(null);
  const [stationState, setStationState] = React.useState<
    "available" | "reserved"
  >("available");

  const handleStationClick = () => {
    setShowStation(true);
  };

  const handleCloseOverlay = () => {
    setShowStation(false);
  };

  // React component for marker content
  const MarkerContent = ({ availableCount }: { availableCount: number }) => (
    <div className="charging-marker">
      <div dangerouslySetInnerHTML={{ __html: mapPinGreen }} />
      <span className="marker-count">
        {availableCount > 0 ? availableCount : ""}
      </span>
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

      // Marker content
      const markerDiv = document.createElement("div");
      const root = createRoot(markerDiv);
      root.render(<MarkerContent availableCount={availableCount} />);

      // Create marker
      const marker = new MarkerClass({
        position: station.location,
        map,
        title: station.address,
        content: markerDiv,
      });

      // InfoWindow content
      const infoDiv = document.createElement("div");

      const infoRoot = createRoot(infoDiv);
      infoDiv.style.width = "15rem"; // adjust width
      infoDiv.style.height = "7rem"; // adjust height
      const infoWindow = new google.maps.InfoWindow({
        content: infoDiv,
      });

      infoRoot.render(
        <StationInfo
          reservedCharger={"5160-01"}
          station={station}
          handleClose={() => infoWindow.close()}
          stateOfStation={availableCount > 0 ? "available" : "reserved"}
          handleStationClick={() => {
            setSelectedStation(station);
            setShowStation(true); // opens your overlay
          }}
        />
      );

      markerDiv.onclick = () => {
        infoWindow.open({
          anchor: marker,
          map,
        });
      };

      console.log("Added marker with InfoWindow:", marker);
    });
  };

  return (
    <Window>
      {selectedStation && (
        <Overlay
          show={showStation}
          defaultContent="beginCharging"
          onClose={handleCloseOverlay}
          station={selectedStation}
          reservedCharger={"5160-01"}
        />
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
