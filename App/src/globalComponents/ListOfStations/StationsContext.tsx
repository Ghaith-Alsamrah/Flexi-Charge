import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { ChargingStation } from "../../components/BackEnd/http";
import { fetchChargingStations } from "../../components/BackEnd/http";

interface StationsContextType {
  stations: ChargingStation[];
  loading: boolean;
  error: string | null;
  refreshStations: () => Promise<void>;
  updateStation: (
    stationId: string,
    updatedStation: Partial<ChargingStation>
  ) => void;
}

const StationsContext = createContext<StationsContextType | undefined>(
  undefined
);

interface StationsProviderProps {
  children: ReactNode;
}

export function StationsProvider({ children }: StationsProviderProps) {
  const [stations, setStations] = useState<ChargingStation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadStations = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchChargingStations();
      setStations(response.responseObject);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch charging stations"
      );
      console.error("Error fetching charging stations:", err);
    } finally {
      setLoading(false);
    }
  };

  const refreshStations = async () => {
    await loadStations();
    console.log("Stations refreshed");
  };

  const updateStation = (
    stationId: string,
    updatedStation: Partial<ChargingStation>
  ) => {
    setStations((prevStations) =>
      prevStations.map((station) =>
        station.stationId === stationId
          ? { ...station, ...updatedStation }
          : station
      )
    );
  };

  useEffect(() => {
    loadStations();
  }, []);

  const value: StationsContextType = {
    stations,
    loading,
    error,
    refreshStations,
    updateStation,
  };

  return (
    <StationsContext.Provider value={value}>
      {children}
    </StationsContext.Provider>
  );
}

// Function to use the StationsContext in components
export function useStations(): StationsContextType {
  const context = useContext(StationsContext);
  if (context === undefined) {
    throw new Error("useStations must be used within a StationsProvider");
  }
  return context;
}
