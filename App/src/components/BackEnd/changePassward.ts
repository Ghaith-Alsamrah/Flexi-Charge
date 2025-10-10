import { useAuth } from "../../globalComponents/Authotication/AuthContext";
export interface UserRegistrationData {
  password: string;
}

const API_URL = "http://13.60.242.161:3000/";
const update_user = "users/me";

export function useChangePassword() {
  const { getLocalItem } = useAuth();

  const token = getLocalItem("token");

  const changePassword = async (data: UserRegistrationData) => {
    const user_info = {
      password: data.password,
    };


    try {
      const updateUser = await fetch(`${API_URL}${update_user}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(user_info),
      });

      if (!updateUser.ok) {
        throw new Error("Network error");
      }
      return await updateUser.json();
    } catch (error: any) {
      console.error("Error changing password:", error);
      return { success: false, message: error.message };
    }
  };

  return { changePassword };
}
