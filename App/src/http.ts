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
      const response = await fetch(API_URL);
      const resData = await response.json();
      return resData;
  }