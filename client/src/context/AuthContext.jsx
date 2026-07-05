import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("tastemind_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (userData, token) => {
    localStorage.setItem("tastemind_user", JSON.stringify(userData));
    localStorage.setItem("tastemind_token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("tastemind_user");
    localStorage.removeItem("tastemind_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);