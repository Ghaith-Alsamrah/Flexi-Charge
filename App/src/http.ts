export interface Charger {
  id: string;
  status: "available" | "unavailable" | "out of order" | string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface ChargingStation {
  stationId: string;
  name: string;
  address: string;
  coordinates: Coordinates;
  availableChargers: number;
  totalChargers: number;
  pricePerKwh: number;
  chargers: Charger[];
}

export interface ChargingStationsResponse {
  success: boolean;
  message: string;
  responseObject: ChargingStation[];
  statusCode: number;
}

const API_URL_Stations = "http://13.60.242.161:3000/stations";

export async function fetchChargingStations(): Promise<ChargingStationsResponse> {
  try {
    const response = await fetch(API_URL_Stations, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const resData = await response.json();

    if (!resData || !Array.isArray(resData.responseObject)) {
      throw new Error("Invalid response format: expected responseObject array");
    }

    return resData;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to fetch charging stations");
  }
}

const API = "http://13.60.242.161:3000/";

// ___________________________________________________________________________ The actual API calls ___________________________________________________________________________

export const testHealthCheck = async () => {
  try {
    const response = await fetch(`${API}health-check`, {
      method: "GET",
    });
    console.log(response);
  } catch (error) {
    console.error("Error during health check:", error);
  }
};

export interface CardDetails {
  number: string;
  csv: string;
  expiryDate: string; // Format: "MM/YY"
}

export interface StartSessionRequest {
  payment: "card" | "invoice";
  card: CardDetails | null;
}

export interface ChargingSession {
  id: string;
  chargerId: string;
  station: {
    id: string;
    name: string;
  };
  startedAt: string;
  chargingSpeedKw: number;
  pricePerKwh: number;
  status: "RUNNING" | "STOPPED";
}

export const startChargingSession = async (
  chargerId: string,
  paymentMethod: "card" | "invoice",
  cardDetails?: CardDetails
) => {
  try {
    if (paymentMethod === "card" && !cardDetails) {
      throw new Error("Card details are required for card payment");
    }

    const requestBody = {
      payment: paymentMethod,
      card: paymentMethod === "card" ? cardDetails || null : null,
    };

    const response = await fetch(`${API}charger-status/start/${chargerId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `Failed to start session: ${errorData.message || response.statusText}`
      );
    }
    console.log("Check the response of start charging", response.status);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to start charging session");
  }
};

export const stopChargingSession = async (sessionId: string) => {
  try {
    const response = await fetch(`${API}charger-status/stop/${sessionId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `Failed to stop session: ${errorData.message || response.statusText}`
      );
    }

    const data = await response.json();
    return data;

    console.log("Check the response of stop charging", response.status);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Failed to stop charging session");
  }
};
