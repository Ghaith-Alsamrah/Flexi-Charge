import { useAuth } from "../../globalComponents/Authotication/AuthContext";

export interface Session {
  sessionId: string;
}

export interface ChargingStatus {
  message: string;
  responseObject: {
    id: string;
    chargerId: string;
    station: {
      id: string;
      name: string;
    };
    startTime: string;
    kwhCharged: number;
    chargingSpeedKw: number;
    timeRemainingSec: number;
    batteryPercent: number;
    status: "RUNNING" | "STOPPED" | "COMPLETED" | string;
  };
  statusCode: number;
}

const API_URL = "http://13.60.242.161:3000/";

const startChargingAPI = `${API_URL}sessions/start/`;
const stopCharging = `${API_URL}sessions/stop`;
const chargingStatus = `${API_URL}sessions/user/active`;
//_______________________________________________________________________________________________________________
export function useUserStartCharging() {
  const { getLocalItem } = useAuth();

  const startCharging = async (data: Session) => {
    const cardPayment = {
      payment: "card",
      card: {
        number: "123456789123456",
        csv: "123",
        expiryDate: "12/25",
      },
    };
    const startChargingSession = `${startChargingAPI}${data.sessionId}`;
    try {
      const response = await fetch(startChargingSession, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getLocalItem("token")}`,
        },
        body: JSON.stringify(cardPayment),
      });
      if (response.status !== 201) {
        const data = await response.json();
        console.error(
          "Failed to start charging status (startCharging)",
          response.status,
          "  ",
          data.message
        );
      } else {
        const responseData = await response.json();
        console.log("the start charging data is", responseData);
      }
    } catch (error: any) {
      console.error("whatever", error);
    }
  };
  return startCharging;
}
//_______________________________________________________________________________________________________________

export function useUserStopCharging() {
  const { getLocalItem } = useAuth();
  const stopChargingFn = async () => {
    try {
      const response = await fetch(stopCharging, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getLocalItem("token")}`,
        },
      });
      if (response.status !== 201) {
        const data = await response.json();
        console.error(
          "Failed to fetch charging status",
          response.status,
          response.status,
          "  ",
          data.message
        );
      }
    } catch (error: any) {
      console.log("whatever", error);
    }
  };
  return stopChargingFn;
}
//_______________________________________________________________________________________________________________

export function useChargingStatus() {
  const { getLocalItem } = useAuth();

  const getChargingStatus = async (): Promise<ChargingStatus | null> => {
    try {
      const response = await fetch(chargingStatus, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getLocalItem("token")}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        console.error(
          "Failed to fetch charging status",
          response.status,
          response.status,
          "  ",
          data.message
        );
        return null;
      }

      const data: ChargingStatus = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching charging status:", error);
      return null;
    }
  };

  return getChargingStatus;
}
//_______________________________________________________________________________________________________________
