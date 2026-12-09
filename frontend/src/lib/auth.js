import { createContext, useContext, useEffect, useState, createElement } from "react";
import { api } from "./api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    api.get("/auth/me").then((r) => setUser(r.data)).catch(() => setUser(false));
  }, []);
  const logout = async () => {
    await api.post("/auth/logout").catch(() => {});
    setUser(false);
  };
  return createElement(AuthCtx.Provider, { value: { user, setUser, logout } }, children);
}

export const useAuth = () => useContext(AuthCtx);
