// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../test/msw/server";
import CreateAccount from "../src/components/CreateAccount/CreateAccount";
import { vi, describe, it, expect, beforeEach } from "vitest";
import "@testing-library/jest-dom";
/* eslint-disable @typescript-eslint/no-explicit-any */

// Mocking the router, the vi.fn() function is a logger
//The mod keeping the rest of the imports, and the userNavigate is being mocked to remove its functionality
//as it is not needed for this test
const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (orig) => {
  const mod: any = await orig();
  return {
    ...mod,
    useNavigate: () => mockNavigate,
  };
});

// Same as the previous one, it is to remove the functionality of button as it is not needed.
vi.mock("../Button/Button", () => ({
  default: (props: any) => (
    <button onClick={props.onClick} className={props.className} type="button">
      {props.children ?? props.text ?? "Create Account"}
    </button>
  ),
}));

describe("CreateAccount", () => {
  beforeEach(() => {
    //Removing the previous tests to keep this test isloted from the rest to reduce conflicts
    mockNavigate.mockClear();
    localStorage.clear();
  });

  it("registers successfully and navigates to /findCharger/map", async () => {
    render(<CreateAccount />);

    // The component doesn't use <label htmlFor>, so query the visible text container then its input
    const firstName = (() => {
      const label = screen.getByText(/first name:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const surname = (() => {
      const label = screen.getByText(/surname:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const phone = (() => {
      const label = screen.getByText(/phone number:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const email = (() => {
      const label = screen.getByText(/email:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const password = (() => {
      const label = screen.getByText(/^password:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const confirmPassword = (() => {
      const label = screen.getByText(/confirm password:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const address = (() => {
      const label = screen.getByText(/address:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const city = (() => {
      const label = screen.getByText(/city:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();

    await userEvent.type(firstName, "Jane");
    await userEvent.type(surname, "Doe");
    await userEvent.type(phone, "+4612345678");
    await userEvent.type(email, "jane@example.com");
    await userEvent.type(password, "StrongPass1");
    await userEvent.type(confirmPassword, "StrongPass1");
    await userEvent.type(address, "Main St 1");
    await userEvent.type(city, "Jönköping");

    await userEvent.click(
      screen.getByRole("button", { name: /create account/i })
    );

    // Component should navigate after successful registration (MSW default 201)
    expect(mockNavigate).toHaveBeenCalledWith("/findCharger/map");
    expect(screen.queryByText(/email already exists!/i)).toBeNull();
  });

  it("shows form error on 409", async () => {
    // overriding the msw to ensure the error code of 409
    server.use(
      http.post("*/users/register", async () => {
        return HttpResponse.json({ message: "exists" }, { status: 409 });
      })
    );

    render(<CreateAccount />);

    const firstName = (() => {
      const label = screen.getByText(/first name:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const surname = (() => {
      const label = screen.getByText(/surname:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const phone = (() => {
      const label = screen.getByText(/phone number:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const email = (() => {
      const label = screen.getByText(/email:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const password = (() => {
      const label = screen.getByText(/^password:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const confirmPassword = (() => {
      const label = screen.getByText(/confirm password:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const address = (() => {
      const label = screen.getByText(/address:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();
    const city = (() => {
      const label = screen.getByText(/city:/i);
      const container = label.closest(".input-container")!;
      return container.querySelector("input") as HTMLInputElement;
    })();

    await userEvent.type(firstName, "Jane");
    await userEvent.type(surname, "Doe");
    await userEvent.type(phone, "+4612345678");
    await userEvent.type(email, "jane@example.com");
    await userEvent.type(password, "StrongPass1");
    await userEvent.type(confirmPassword, "StrongPass1");
    await userEvent.type(address, "Main St 1");
    await userEvent.type(city, "Jönköping");

    await userEvent.click(
      screen.getByRole("button", { name: /create account/i })
    );

    // Expect error message from component
    expect(
      await screen.findByText(/email already exists!/i)
    ).toBeInTheDocument();

    // Should not navigate
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
