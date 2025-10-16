// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "./msw/server";
import { vi, describe, it, expect, beforeEach } from "vitest";
import UserHistory from "../src/components/User_history/UserHistory";
import "@testing-library/jest-dom";

//_____________________________________Imports and data that need to be mocked  _________________________________________________________

vi.mock("../src/components/Window/Window", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="window-mock">{children}</div>
  ),
}));

vi.mock("../src/components/User_history/UserHistory.css", () => ({}));

const mockGetHistory = vi.fn();
vi.mock("../src/components/BackEnd/history", async (orig) => {
  const mod: any = await orig();
  return {
    ...mod,
    useHistory: () => mockGetHistory,
  };
});

const mockHistoryData = {
  success: true,
  message: "History found",
  responseObject: {
    items: [
      {
        location: "Downtown Oslo Charging Station",
        totalAmount: 145.3,
        currency: "NOK",
        date: "2025-10-14T10:30:00Z",
        durationSec: 3600,
        kWh: 25.5,
        pricePerkWh: 5.7,
      },
      {
        location: "Shopping Mall Bergen",
        totalAmount: 89.9,
        currency: "NOK",
        date: "2025-10-13T14:15:00Z",
        durationSec: 2400,
        kWh: 15.8,
        pricePerkWh: 5.69,
      },
      {
        location: "Airport Stavanger",
        totalAmount: 200.7,
        currency: "NOK",
        date: "2025-10-12T08:45:00Z",
        durationSec: 5400,
        kWh: 35.2,
        pricePerkWh: 5.7,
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

const mockHistoryPage2 = {
  success: true,
  message: "History found",
  responseObject: {
    items: [
      {
        location: "Test Location Page 2",
        totalAmount: 99.99,
        currency: "NOK",
        date: "2025-10-11T12:00:00Z",
        durationSec: 1800,
        kWh: 18.0,
        pricePerkWh: 5.55,
      },
    ],
    pagination: {
      page: 2,
      limit: 10,
      total: 4,
      totalPages: 2,
    },
  },
  statusCode: 200,
};

//_________________________________________________________ Clean up before the test _________________________________________________________

describe("UserHistory", () => {
  beforeEach(() => {
    mockGetHistory.mockClear();
    localStorage.clear();
  });

  //_________________________________________________________ The actual Tests _________________________________________________________

  it("loads and displays charging history successfully", async () => {
    // Mock successful API response
    mockGetHistory.mockResolvedValueOnce(mockHistoryData);

    render(<UserHistory />);

    expect(screen.getByText("Loading charging history...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Charging History")).toBeInTheDocument();
    });

    expect(
      screen.getByText("Downtown Oslo Charging Station")
    ).toBeInTheDocument();
    expect(screen.getByText("Shopping Mall Bergen")).toBeInTheDocument();
    expect(screen.getByText("Airport Stavanger")).toBeInTheDocument();

    expect(screen.getByText("145.30 NOK")).toBeInTheDocument();
    expect(screen.getByText("89.90 NOK")).toBeInTheDocument();
    expect(screen.getByText("200.70 NOK")).toBeInTheDocument();

    expect(mockGetHistory).toHaveBeenCalledTimes(1);
  });
});
