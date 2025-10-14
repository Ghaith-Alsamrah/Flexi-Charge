import { describe, it, expect } from "vitest";

const URL = "http://13.60.242.161:3000/";
const registerEndpoint = "users/register";

describe("Integration testing registration API", () => {
  it("should register a user successfully", async () => {
    const registrationData = {
      email: `test${Date.now()}@example.com`, // unique email per test
      password: "Password123!",
      firstname: "John",
      surname: "Doe",
      phone_Number: "1234567890",
      country: "USA",
      postcode: "12345",
      town: "NY",
      streetaddress: "123 Street",
    };

    // Call registration API
    const response = await fetch(`${URL}${registerEndpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: registrationData.email,
        password: registrationData.password,
      }),
    });

    const data = await response.json();

    expect(response.status).toBe(201); // HTTP 201
    expect(data.responseObject?.token).toBeDefined(); // token exists
  });
});



describe("Registration API - duplicate email check", () => {
  it("should return 409 if email already exists", async () => {
    // Create a unique email for this test
    const email = `duplicate${Date.now()}@example.com`;

    const userData = {
      email,
      password: "Password123!",
      firstname: "John",
      surname: "Doe",
      phone_Number: "1234567890",
      country: "USA",
      postcode: "12345",
      town: "NY",
      streetaddress: "123 Street",
    };

    // First registration (should succeed)
    const firstResponse = await fetch(`${URL}${registerEndpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userData.email, password: userData.password }),
    });

    expect(firstResponse.status).toBe(201);
    const firstData = await firstResponse.json();
    expect(firstData.responseObject?.token).toBeDefined();

    // Second registration with the same email (should fail with 409)
    const secondResponse = await fetch(`${URL}${registerEndpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: userData.email, password: userData.password }),
    });

    expect(secondResponse.status).toBe(409); // email already exists
    const secondData = await secondResponse.json();
    expect(secondData.success).toBe(false);

    console.log("Duplicate email error message:", secondData.message);
  });
});
