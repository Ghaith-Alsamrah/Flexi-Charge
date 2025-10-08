import { useAuth } from "../../globalComponents/Authotication/AuthContext";

export interface UserRegistrationData {
  email: string;
  password: string;
  firstname: string;
  surname: string;
  phone_Number: string;
  country: string;
  postcode: string;
  town: string;
  streetaddress: string;
}

const API_URL = "http://13.60.242.161:3000/";
const register = "users/register";
const update_user = "users/me";

export function useRegisterUser() {
  const { setCookie, getCookie } = useAuth();

  const registerUser = async (data: UserRegistrationData) => {
    const registeration = {
      email: data.email,
      password: data.password,
    };
    const user_info = {
      firstname: data.firstname,
      surname: data.surname,
      street: data.streetaddress,
      town: data.town,
      post_code: data.postcode,
      phone_number: data.phone_Number,
      country: data.country,
    };

    try {
      const response = await fetch(`${API_URL}${register}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registeration),
      });
      const result = await response.json();

      if (!response.ok) {
        return { status: response.status, result };
      }

      const token = result.responseObject.token;
      setCookie("token", token);

      const updateUser = await fetch(`${API_URL}${update_user}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getCookie("token")}`,
        },
        body: JSON.stringify(user_info),
      });

      if (!updateUser.ok) {
        throw new Error("Network error");
      }

      return await updateUser.json();
    } catch (error: any) {
      console.error("Error registering user:", error);
      return { success: false, message: error.message };
    }
  };

  return { registerUser };
}
