export interface Charger {
  chargerId: string;
  status: "available" | "unavailable" | "out of order";
}

export interface ChargingStation {
  stationId: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  price: number;
  chargers: Charger[];
}

export interface ChargingStationsResponse {
  chargingStations: ChargingStation[];
}

const API_URL =
  "https://ahmad-alhindy.github.io/mockapi/charging_stations.json"; // API endpoint for fetching charging stations

export async function fetchChargingStations(): Promise<ChargingStationsResponse> {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const resData = await response.json();

    if (!resData || !Array.isArray(resData.chargingStations)) {
      throw new Error(
        "Invalid response format: expected chargingStations array"
      );
    }

    return resData;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to fetch charging stations");
  }
}
