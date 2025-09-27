import GoogleMap from "./GoogleMap";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./Map.css";
import { mapPinGreen } from "./MapPins";

const Map = () => {
  const { stations } = useStations();

  const addStationsToMap = (
    map: google.maps.Map,
    MarkerClass: typeof google.maps.marker.AdvancedMarkerElement
  ) => {
    stations.forEach((station) => {
      const availableCount = station.chargers.filter(
        (c) => c.status === "available"
      ).length;

      const markerDiv = document.createElement("div");
      markerDiv.onclick = () => {
        alert(`Station: ${station.address}\nPrice: $${station.price}/kWh`);
      };
      markerDiv.className = "charging-marker";
      markerDiv.innerHTML = `
        ${mapPinGreen}
        <span class="marker-count">${availableCount}</span>
`;

      const marker = new MarkerClass({
        position: station.location,
        map,
        title: station.address,
        content: markerDiv,
      });
      console.log("Added marker for station:", marker);
    });
  };

  return (
    <div className="mapDiv">
      <GoogleMap
        apiKey="AIzaSyAI0ljBDq_BzBdZhKr8TqUAJ5GUVMqvGKw"
        onMapReady={({ map, AdvancedMarkerElement }) =>
          addStationsToMap(map, AdvancedMarkerElement)
        }
      />
    </div>
  );
};

export default Map;
