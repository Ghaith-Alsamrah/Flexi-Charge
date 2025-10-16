// @vitest-environment jsdom
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../test/msw/server";
import Login from "../src/components/LogIn/LogIn";
import ChargingInProgress from "../src/components/ChargingInProgress/ChargingInProgress";
import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import "@testing-library/jest-dom";
/* eslint-disable @typescript-eslint/no-explicit-any */

// Mocking the router
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (orig) => {
  const mod: any = await orig();
  return {
    ...mod,
    useNavigate: () => mockNavigate,
  };
});

// Mock Button as a simple HTML button
vi.mock("../Button/Button", () => ({
  default: (props: any) => (
    <button onClick={props.onClick} className={props.className} type="button">
      {props.children ?? props.text ?? "Log in"}
    </button>
  ),
}));

describe("Login", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
  });

  it("logs in successfully, navigates to my-pages, and calls onSuccess", async () => {
    const onSuccess = vi.fn();

    render(<Login onSuccess={onSuccess} />);

    await userEvent.type(screen.getByLabelText(/email/i), "jane@example.com");
    await userEvent.type(screen.getByLabelText(/password/i), "supersecret");

    const loginButtons = screen.getAllByRole("button", { name: /log in/i });
    // This is by causing an issue with having multiple logining in buttons ;-;
    await userEvent.click(loginButtons[0]);

    await screen.findByText(/sign in/i);

    expect(mockNavigate).toHaveBeenCalledWith("my-pages");
    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/wrong email or password/i)).toBeNull();
  });

  it("shows form error on 401", async () => {
    server.use(
      http.post("*/users/login", async () =>
        HttpResponse.json({ message: "unauthorized" }, { status: 401 })
      )
    );

    render(<Login />);

    await userEvent.type(screen.getByLabelText(/email/i), "bad@example.com");
    await userEvent.type(screen.getByLabelText(/password/i), "wrong");

    const loginButtons = screen.getAllByRole("button", { name: /log in/i });
    await userEvent.click(loginButtons[0]);

    expect(
      await screen.findByText(/wrong email or password!/i)
    ).toBeInTheDocument();

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it("toggles Remember me checkbox", async () => {
    render(<Login />);

    const checkbox = screen.getByRole("checkbox", { name: /remember me/i });
    expect(checkbox).not.toBeChecked();

    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    await userEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });
});

afterEach(() => {
  server.resetHandlers();
});

describe("ChargingInProgress", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("token", "test-token");
  });

  it("renders 65% from API", async () => {
    server.use(
      http.get("*/sessions/user/active", () =>
        HttpResponse.json(
          {
            message: "ok",
            responseObject: {
              id: "s1",
              chargerId: "c1",
              station: { id: "st1", name: "Downtown" },
              startTime: "2025-10-09T14:30:00Z",
              kwhCharged: 15.5,
              chargingSpeedKw: 22,
              timeRemainingSec: 2000,
              batteryPercent: 65,
              status: "RUNNING",
            },
            statusCode: 200,
          },
          { status: 200 }
        )
      )
    );

    const station = { address: "Main St 1, Jönköping" } as any;

    const { container } = render(<ChargingInProgress station={station} />);

    await screen.findByText(/charging in progress/i);

    const percentSpan = container.querySelector(
      ".position-absolute.translate-middle"
    ) as HTMLElement | null;
    expect(percentSpan).not.toBeNull();

    await waitFor(() => {
      expect(percentSpan!.textContent?.replace(/\s/g, "")).toContain("65%");
    });
    //I used chatgpt for these circle calculations
    const expectedCircumference = 2 * Math.PI * 90;
    const expectedOffset = expectedCircumference * (1 - 65 / 100);

    await waitFor(() => {
      const circles = container.querySelectorAll("svg circle");
      expect(circles.length).toBeGreaterThanOrEqual(2);
      const progressArc = circles[1] as SVGCircleElement;

      const offsetAttr = progressArc.getAttribute("stroke-dashoffset");
      expect(offsetAttr).not.toBeNull();

      const offsetNum = Number(offsetAttr);
      expect(offsetNum).toBeCloseTo(expectedOffset, 2);
    });
  });
  // till here -------------------------------------------------------------------------
  it("updates percentage when status changes", async () => {
    let calls = 0;
    server.use(
      http.get("*/sessions/user/active", () => {
        calls += 1;
        const batteryPercent = calls === 1 ? 65 : calls === 2 ? 70 : 75;
        return HttpResponse.json(
          {
            message: "ok",
            responseObject: {
              id: "s1",
              chargerId: "c1",
              station: { id: "st1", name: "Downtown" },
              startTime: "2025-10-09T14:30:00Z",
              kwhCharged: 15.5,
              chargingSpeedKw: 22,
              timeRemainingSec: 2000,
              batteryPercent,
              status: "RUNNING",
            },
            statusCode: 200,
          },
          { status: 200 }
        );
      })
    );

    const station = { address: "Main St 1, Jönköping" } as any;

    let key = 1;
    const { container, rerender } = render(
      <ChargingInProgress station={station} key={String(key)} />
    );

    const percentText = () =>
      (
        container.querySelector(
          ".position-absolute.translate-middle"
        ) as HTMLElement | null
      )?.textContent?.replace(/\s/g, "") ?? "";

    await screen.findByText(/charging in progress/i);
    await waitFor(() => {
      expect(percentText()).toContain("65%");
    });

    key += 1;
    rerender(<ChargingInProgress station={station} key={String(key)} />);
    await screen.findByText(/charging in progress/i);
    await waitFor(() => {
      expect(percentText()).toContain("70%");
    });

    key += 1;
    rerender(<ChargingInProgress station={station} key={String(key)} />);
    await screen.findByText(/charging in progress/i);
    await waitFor(() => {
      expect(percentText()).toContain("75%");
    });
  });
});
