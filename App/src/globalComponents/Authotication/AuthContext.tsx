import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  setCookie: (name: string, value: string) => void;
  getCookie: (name: string) => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return getCookie("isLoggedIn") === "true";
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

  function handleSetIsLoggedIn(value: boolean) {
    setIsLoggedIn(value);
    setCookie("isLoggedIn", String(value));
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn: handleSetIsLoggedIn,
        setCookie,
        getCookie,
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
