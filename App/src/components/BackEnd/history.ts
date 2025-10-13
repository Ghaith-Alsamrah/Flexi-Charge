import { useAuth } from '../../globalComponents/Authotication/AuthContext';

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

const HISTORY = 'http://13.60.242.161:3000/history/user/charges';

export function useHistory() {
  const { getLocalItem } = useAuth();

  const history = async () => {
    try {
      const response = await fetch(HISTORY, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getLocalItem('token')}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        console.error(
          'Failed to fetch charging history',
          response.status,
          '  ',
          data.message,
        );
        return null;
      }
      const data: ChargingHistoryResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching charging history', error);
      return null;
    }
  };
  return history;
}
