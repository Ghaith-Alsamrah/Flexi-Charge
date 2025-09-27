import React, { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";


interface MapProps {
  apiKey: string;
  onMapReady?: (args: {
    map: google.maps.Map;
    AdvancedMarkerElement: any;
  }) => void;
}

const GoogleMap: React.FC<MapProps> = ({ apiKey, onMapReady }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey,
      version: "weekly",
      libraries: ["places", "marker"], // include marker library
    });

    (async () => {
      const { Map } = (await loader.importLibrary(
        "maps"
      )) as google.maps.MapsLibrary;

      const { AdvancedMarkerElement } = (await loader.importLibrary(
        "marker"
      )) as google.maps.MarkerLibrary;

      if (mapRef.current) {
        const map = new Map(mapRef.current, {
          center: { lat: 57.7815, lng: 14.1562 }, // Jönköping
          zoom: 14,
          mapId: "1",
        });

        onMapReady?.({ map, AdvancedMarkerElement });
      }
    })();
  }, [apiKey, onMapReady]);

  return <div ref={mapRef} style={{ width: "100%", height: "100vh" }} />;
};

export default GoogleMap;
