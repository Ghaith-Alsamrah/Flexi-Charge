import GoogleMap from "./GoogleMap";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./Map.css"; // include your CSS for .charging-marker
import MarkerIcon from "../../../LogosGeneral/SVG/logo_seperate_light.svg"; // adjust the path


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
      markerDiv.className = "charging-marker";
      markerDiv.innerHTML = `
  <img src="${MarkerIcon}" alt="marker" class="marker-svg" />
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
    <GoogleMap
      apiKey="AIzaSyAI0ljBDq_BzBdZhKr8TqUAJ5GUVMqvGKw"
      onMapReady={({ map, AdvancedMarkerElement }) =>
        addStationsToMap(map, AdvancedMarkerElement)
      }
    />
  );
};

export default Map;
