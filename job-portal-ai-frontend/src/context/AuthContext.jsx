import React, { createContext, useContext, useState } from "react";
import { authAPI } from "../api/aiApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const savedUser = localStorage.getItem("talentpulse_user");

  const [user, setUser] = useState(savedUser ? JSON.parse(savedUser) : null);
  const [loading, setLoading] = useState(false);

  const login = async (formData) => {
    const res = await authAPI.login(formData);
    setUser(res.data.user);
    localStorage.setItem("talentpulse_user", JSON.stringify(res.data.user));
    return res;
  };

  const register = async (formData) => {
    return await authAPI.register(formData);
  };

  const logout = async () => {
    await authAPI.logout();
    setUser(null);
    localStorage.removeItem("talentpulse_user");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);