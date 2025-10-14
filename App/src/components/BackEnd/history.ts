import { useAuth } from "../../globalComponents/Authotication/AuthContext";

export interface ChargingHistoryResponse {
  success: boolean;
  message: string;
  responseObject: {
    items: ChargingSession[];
    pagination: Pagination;
  };
  statusCode: number;
}

export interface ChargingSession {
  location: string;
  totalAmount: number;
  currency: string;
  date: string;
  durationSec: number;
  kWh: number;
  pricePerkWh: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export const chargingHistoryExample: ChargingHistoryResponse = {
  success: true,
  message: "Charging history retrieved successfully",
  responseObject: {
    items: [
      {
        location: "Downtown Charging Station - Oslo",
        totalAmount: 145.5,
        currency: "NOK",
        date: "2025-10-12T14:30:00Z",
        durationSec: 3600,
        kWh: 25.5,
        pricePerkWh: 5.7,
      },
      {
        location: "Shopping Mall - Bergen",
        totalAmount: 89.2,
        currency: "NOK",
        date: "2025-10-10T09:15:00Z",
        durationSec: 2400,
        kWh: 15.8,
        pricePerkWh: 5.65,
      },
      {
        location: "Airport Charging Hub - Stavanger",
        totalAmount: 203.75,
        currency: "NOK",
        date: "2025-10-08T16:45:00Z",
        durationSec: 5400, // 1.5 hours
        kWh: 35.2,
        pricePerkWh: 5.79,
      },
    ],
    pagination: {
      page: 1,
      limit: 10,
      total: 3,
      totalPages: 1,
    },
  },
  statusCode: 200,
};

const HISTORY = "http://13.60.242.161:3000/history/user/charges";

export function useHistory() {
  const { getLocalItem } = useAuth();

  const history = async () => {
    try {
      const response = await fetch(HISTORY, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getLocalItem("token")}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        console.error(
          "Failed to fetch charging history",
          response.status,
          "  ",
          data.message
        );
        return null;
      }
      const data: ChargingHistoryResponse = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching charging history", error);
      return null;
    }
  };
  return history;
}
