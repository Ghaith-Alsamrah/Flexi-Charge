import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import type { ChargingStation } from "../../http";

// Example component showing how to use the global stations context
export function StationsExample() {
  const { stations, loading, error, refreshStations, updateStation } =
    useStations();

  if (loading) {
    return <div>Loading charging stations...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={refreshStations}>Retry</button>
      </div>
    );
  }

  const handleUpdateStation = (stationId: string) => {
    // Example of updating a station locally
    updateStation(stationId, {
      price: Math.floor(Math.random() * 50) + 10, // Random price between 10-60
    });
  };

  return (
    <div>
      <h2>Charging Stations ({stations.length})</h2>
      <button onClick={refreshStations}>Refresh Stations</button>

      <div style={{ marginTop: "20px" }}>
        {stations.map((station: ChargingStation) => (
          <div
            key={station.stationId}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>Station {station.stationId}</h3>
            <p>
              <strong>Address:</strong> {station.address}
            </p>
            <p>
              <strong>Price:</strong> ${station.price}/hour
            </p>
            <p>
              <strong>Location:</strong> {station.location.lat},{" "}
              {station.location.lng}
            </p>
            <p>
              <strong>Available Chargers:</strong>{" "}
              {station.chargers.filter((c) => c.status === "available").length}/
              {station.chargers.length}
            </p>

            <button onClick={() => handleUpdateStation(station.stationId)}>
              Update Price (Demo)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
