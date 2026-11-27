import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("inkspace_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("inkspace_token");
    if (!token) return;
    api.get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem("inkspace_user", JSON.stringify(data.user));
      })
      .catch(() => logout());
  }, []);

  function saveSession(data) {
    localStorage.setItem("inkspace_token", data.token);
    localStorage.setItem("inkspace_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("inkspace_token");
    localStorage.removeItem("inkspace_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, saveSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);