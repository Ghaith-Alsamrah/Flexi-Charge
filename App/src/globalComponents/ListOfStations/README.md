# Global Stations Context

This document explains how to use the global stations context to manage charging station data throughout your application.

## Overview

The `StationsContext` provides a centralized way to:

- Fetch charging stations data once on app initialization
- Access stations data from any component without prop drilling
- Update stations data locally when needed
- Refresh data from the API on demand
- Handle loading states and errors consistently

## Setup

The `StationsProvider` is already wrapped around your main app in `App.tsx`, making the stations data available globally.

## Usage

### Basic Usage

```tsx
import { useStations } from "../contexts/StationsContext";

function MyComponent() {
  const { stations, loading, error } = useStations();

  if (loading) return <div>Loading stations...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {stations.map((station) => (
        <div key={station.stationId}>
          <h3>{station.address}</h3>
          <p>Price: ${station.price}/hour</p>
          <p>
            Available chargers:{" "}
            {station.chargers.filter((c) => c.status === "available").length}
          </p>
        </div>
      ))}
    </div>
  );
}
```

### Advanced Usage

```tsx
import { useStations } from "../contexts/StationsContext";

function StationManager() {
  const { stations, loading, error, refreshStations, updateStation } =
    useStations();

  const handleRefresh = async () => {
    await refreshStations(); // Fetches fresh data from API
  };

  const handleUpdateStationPrice = (stationId: string, newPrice: number) => {
    updateStation(stationId, { price: newPrice }); // Updates locally
  };

  const handleMarkChargerUnavailable = (
    stationId: string,
    chargerId: string
  ) => {
    const station = stations.find((s) => s.stationId === stationId);
    if (station) {
      const updatedChargers = station.chargers.map((charger) =>
        charger.chargerId === chargerId
          ? { ...charger, status: "unavailable" as const }
          : charger
      );
      updateStation(stationId, { chargers: updatedChargers });
    }
  };

  return (
    <div>
      <button onClick={handleRefresh} disabled={loading}>
        {loading ? "Refreshing..." : "Refresh Stations"}
      </button>

      {/* Your component JSX */}
    </div>
  );
}
```

## Available Context Values

### Data Properties

- `stations: ChargingStation[]` - Array of all charging stations
- `loading: boolean` - Whether data is currently being fetched
- `error: string | null` - Error message if fetch failed

### Methods

- `refreshStations(): Promise<void>` - Refetch stations data from API
- `updateStation(stationId: string, updates: Partial<ChargingStation>): void` - Update a station locally

## When to Refresh vs Update

### Use `refreshStations()` when:

- User explicitly requests fresh data
- You suspect the server data has changed
- After performing server-side operations
- On app focus/resume (if implementing)

### Use `updateStation()` when:

- Making optimistic UI updates
- Reflecting local state changes
- Updating based on user interactions
- Temporary changes that don't need server sync

## Error Handling

The context automatically handles:

- Network errors
- HTTP error responses
- Invalid response formats
- Parse errors

Errors are stored in the `error` state and can be displayed to users or handled programmatically.

## Performance Benefits

1. **Single Fetch**: Stations are fetched once on app load
2. **No Prop Drilling**: Access data from any component level
3. **Optimistic Updates**: Local updates don't require API calls
4. **Cached Data**: Subsequent component mounts use cached data
5. **Controlled Refreshes**: You decide when to fetch fresh data

## Integration with Existing Components

You can now update your existing components to use this context instead of fetching data individually:

```tsx
// Before: Each component fetches its own data
function SelectCharger() {
  const [stations, setStations] = useState([]);

  useEffect(() => {
    fetchChargingStations().then((data) => setStations(data.chargingStations));
  }, []);

  // Component logic...
}

// After: Use global context
function SelectCharger() {
  const { stations } = useStations();

  // Component logic... (no fetching needed)
}
```

## Best Practices

1. **Don't fetch in individual components** - Use the global context instead
2. **Handle loading states** - Always check the loading state before using stations data
3. **Show meaningful errors** - Display user-friendly error messages
4. **Use optimistic updates** - Update UI immediately, sync with server as needed
5. **Refresh strategically** - Don't refresh too frequently to avoid unnecessary API calls

## Example Implementation

Check `components/StationsExample/StationsExample.tsx` for a complete working example of how to use all features of the stations context.
