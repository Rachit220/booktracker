import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("bt_token"));
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("bt_user");
    return u ? JSON.parse(u) : null;
  });

  const login = useCallback((token, user) => {
    localStorage.setItem("bt_token", token);
    localStorage.setItem("bt_user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("bt_token");
    localStorage.removeItem("bt_user");
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
