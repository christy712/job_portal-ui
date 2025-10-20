import { createContext, useContext, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem("user") || null);

  const login = async (email, password) => {
    const res = await axiosInstance.post("/auth/login", { email, password });

    localStorage.setItem("token", res.data.access_token);

    // store user info including role
    localStorage.setItem("user", JSON.stringify({
      email: res.data.email,
      role: res.data.role,
      name: res.data.name,
    }));

    setUser({
      email: res.data.email,
      role: res.data.role,
      name: res.data.name,
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
   axiosInstance.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
