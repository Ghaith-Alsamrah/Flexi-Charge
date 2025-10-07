export interface UserRegistrationData {
  email: string;
  password: string;
}

const API_URL = "http://13.60.242.161:3000/auth/register";



export async function registerUser(data: UserRegistrationData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.status}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const result = await response.json();
      return result;
    } else {
      console.warn("Response is not JSON:", await response.text());
      return { success: false, message: "Server did not return JSON" };
    }

  } catch (error: any) {
    console.error("Error registering user:", error);
    return { success: false, message: error.message };
  }
}