export interface Charger {
  chargerId: string;
  status: "busy" | "available";
}

export interface ChargingStation {
  stationId: string;
  address: string;
  chargers: Charger[];
}

export interface ChargingStationsResponse {
  chargingStations: ChargingStation[];
}



