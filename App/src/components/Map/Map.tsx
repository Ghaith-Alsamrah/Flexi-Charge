import GoogleMap from "./GoogleMap";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./Map.css";
import { mapPinGreen, mapPinRed } from "./MapPins";
import StationInfo from "../StationInfo/StationInfo";
import { createRoot } from "react-dom/client";
import type { ChargingStation } from "../BackEnd/http.ts";
import React, { useState, useCallback, useRef, useEffect } from "react";
import Overlay from "../Overlay/Overlay";
import Window from "../Window/Window.tsx";

const Map = () => {
  const apikey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const [showStation, setShowStation] = useState(false);
  const { stations, refreshStations } = useStations();
  const [selectedStation, setSelectedStation] =
    React.useState<ChargingStation | null>(null);

  const visibleStationsRef = useRef<Set<string>>(new Set());

  const handleCloseOverlay = () => {
    setShowStation(false);
  };

  const toggleStationInfo = useCallback(
    (stationId: string, infoElement: HTMLElement) => {
      const isVisible = visibleStationsRef.current.has(stationId);

      visibleStationsRef.current.forEach((openStationId) => {
        if (openStationId !== stationId) {
          const otherElement = document.querySelector(
            `[data-station-id="${openStationId}"]`
          ) as HTMLElement;
          if (otherElement) {
            otherElement.classList.remove("visible");
            otherElement.classList.add("hidden");
          }
        }
      });
      visibleStationsRef.current.clear();

      if (isVisible) {
        infoElement.classList.remove("visible");
        infoElement.classList.add("hidden");
      } else {
        visibleStationsRef.current.add(stationId);
        infoElement.classList.remove("hidden");
        infoElement.classList.add("visible");
      }
    },
    []
  );

  // _______________________________________________________________________________ MarkerWithInfo Component _______________________________________________________________________________

  const MarkerWithInfo = ({
    station,
    availableCount,
  }: {
    station: ChargingStation;
    availableCount: number;
  }) => {
    const reserved = availableCount === 0 && station.chargers.length > 0;
    return (
      <div className="marker-with-info ">
        <div
          className={
            "hidden " + (availableCount > 0 ? "infoPosition " : "reservedInfo")
          }
          data-station-id={station.stationId}
        >
          <StationInfo
            handleStationClick={() => {
              setSelectedStation(station);
              setShowStation(true);
            }}
            station={station}
            stateOfStation={availableCount > 0 ? "available" : "notAvailable"}
            handleClose={() => {
              const infoElement = document.querySelector(
                `[data-station-id="${station.stationId}"]`
              ) as HTMLElement;
              if (infoElement) {
                toggleStationInfo(station.stationId, infoElement);
              }
            }}
          />
        </div>

        <div
          className="charging-marker"
          onClick={() => {
            const infoElement = document.querySelector(
              `[data-station-id="${station.stationId}"]`
            ) as HTMLElement;
            if (infoElement) {
              toggleStationInfo(station.stationId, infoElement);
            }
          }}
        >
          <div
            dangerouslySetInnerHTML={{
              __html: reserved ? mapPinRed : mapPinGreen,
            }}
          />
          <span className="marker-count">
            {availableCount > 0 ? availableCount : ""}
          </span>
        </div>
      </div>
    );
  };

  // _______________________________________________________________________________ Here we add the stations to the map_______________________________________________________________________________

  interface addStationsToMapProps {
    map: google.maps.Map;
    MarkerClass: typeof google.maps.marker.AdvancedMarkerElement;
  }

  const addStationsToMap = useCallback(
    (props: addStationsToMapProps) => {
      const { map, MarkerClass } = props;
      stations.forEach((station) => {
        const availableCount = station.chargers.filter(
          (c) => c.status === "AVAILABLE"
        ).length;

        const markerDiv = document.createElement("div");

        const root = createRoot(markerDiv);
        root.render(
          <MarkerWithInfo station={station} availableCount={availableCount} />
        );

        const marker = new MarkerClass({
          position: station.coordinates,
          map,
          title: station.address,
          content: markerDiv,
        });

        console.log("Added marker with floating StationInfo:", marker);
      });
    },
    [stations]
  );

  //------------------------------------------------------------ Use effect section -----------------------------------------------------------
  useEffect(() => {
    refreshStations();
  }, []);

  // ____________________________________________________________________________________________________________________________

  return (
    <Window>
      {selectedStation && (
        <Overlay
          callingPage="map"
          show={showStation}
          defaultContent="beginCharging"
          onClose={handleCloseOverlay}
          station={selectedStation}
        />
      )}
      <div className="mapDiv">
        <GoogleMap
          apiKey={apikey}
          onMapReady={({ map, AdvancedMarkerElement }) =>
            addStationsToMap({ map, MarkerClass: AdvancedMarkerElement })
          }
        />
      </div>
    </Window>
  );
};

export default Map;
