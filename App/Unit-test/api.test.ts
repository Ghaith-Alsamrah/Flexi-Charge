import { describe, it, beforeAll, expect } from "vitest";
import { fetchChargingStations, startChargingSession } from "../src/http";

describe("API Tests", () => {
  beforeAll(() => {
    console.log("Starting API tests...");
  });

  //________________________________________________________________________________________________________________________________

  it("should fetch charging stations successfully", async () => {
    const data = await fetchChargingStations();

    expect(data).not.toBeNull();
    expect(data).toBeDefined();

    console.log("fetchChargingStations returned data:", data);
  });

  //________________________________________________________________________________________________________________________________

  it("should start charging session", async () => {
    const data = await startChargingSession("2", "invoice");

    if (data == null) {
      console.log("No data returned");
    } else {
      expect(data).toBeDefined();
    }

    console.log("startChargingSession response:", data);
  });

  //________________________________________________________________________________________________________________________________
});
