import { fireEvent } from "@testing-library/react";
import { render, screen } from "@testing-library/react";
import ChargingInProgress from "../src/components/ChargingInProgress/ChargingInProgress";
import "@testing-library/jest-dom";

describe("ChargingInProgress component", () => {
  it("renders initial state correctly", () => {
    render(<ChargingInProgress />);
    expect(screen.getByText("Charging In Progress")).toBeInTheDocument();
    expect(screen.getByText("90%")); // initial battery level
    expect(screen.getByText("1hr 21min until full")).toBeInTheDocument();
    expect(screen.getByText("Stop Charging")).toBeInTheDocument();
  });

  it("stops charging when button is clicked", () => {
    render(<ChargingInProgress />);
    const button = screen.getByText("Stop Charging");
    fireEvent.click(button);
    expect(screen.getAllByAltText("Charging Stopped")).toBeInTheDocument();
  });
});
