import { createContext, useEffect, useContext, useState } from "react";
import type { ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  setCookie: (name: string, value: string) => void;
  getCookie: (name: string) => string | null;
  setLocalItem: (name: string, value: string) => void;
  getLocalItem: (name: string) => string | null;
  checkToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return getLocalItem("isLoggedIn") === "true";
  });

  function setCookie(name: string, value: string) {
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    const parts = [
      `${name}=${encodeURIComponent(value)}`,
      `expires=${expires}`,
      `path=/`,
      `SameSite=None`,
      `Secure`,
    ];

    document.cookie = parts.join("; ");
  }

  function getCookie(name: string): string | null {
    const cookies = document.cookie.split("; ");
    for (const cookie of cookies) {
      const [key, val] = cookie.split("=");
      if (key === name) {
        return decodeURIComponent(val);
      }
    }
    return null;
  }

  function setLocalItem(name: string, value: string) {
    localStorage.setItem(name, value);
  }
  function getLocalItem(name: string): string | null {
    return localStorage.getItem(name);
  }

  function handleSetIsLoggedIn(value: boolean) {
    setIsLoggedIn(value);
    setCookie("isLoggedIn", String(value));
  }

  async function checkToken() {
    console.log("Checking token validity...");
    try {
      const token = getLocalItem("token");
      if (!token) {
        handleSetIsLoggedIn(false);
        console.log("No token found, logging out.");
        return;
      }

      const response = await fetch("http://13.60.242.161:3000/users/me", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        console.log("Token invalid or expired, logging out.");
        handleSetIsLoggedIn(false);
        localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
      }
    } catch (error) {
      console.error("Error checking token:", error);
    }
    console.log("Token is valid.");
  }

  useEffect(() => {
    checkToken();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn: handleSetIsLoggedIn,
        setCookie,
        getCookie,
        setLocalItem,
        getLocalItem,
        checkToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
