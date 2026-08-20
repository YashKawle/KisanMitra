import { createContext, useContext, useMemo, useState } from 'react';
import api from "../services/api";

const AuthContext = createContext(null);
const STORAGE_KEY = 'kisanmitra-user';

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { id: '', name: '', role: '', email: '', phone: '', location: '', isAuthenticated: false };
    const parsed = JSON.parse(raw);
    return {
      id: parsed.id || '',
      name: parsed.name || '',
      role: parsed.role || '',
      email: parsed.email || '',
      phone: parsed.phone || '',
      location: parsed.location || '',
      token: parsed.token || '',
      isAuthenticated: Boolean(parsed.isAuthenticated),
    };
  } catch (e) {
    return { id: '', name: '', role: '', email: '', phone: '', location: '', token: '', isAuthenticated: false };
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const persistUser = (nextUser) => {
    const normalizedUser = {
      id: nextUser.id || '',
      name: nextUser.name || '',
      role: nextUser.role || '',
      email: nextUser.email || '',
      phone: nextUser.phone || '',
      location: nextUser.location || '',
      token: nextUser.token || '',
      isAuthenticated: Boolean(nextUser.isAuthenticated),
    };
    setUser(normalizedUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedUser));
    return normalizedUser;
  };

  const login = async (details) => {
    try {
      const response = await api.post("/login", details);
      return persistUser({
        ...response.data.user,
        token: response.data.token,
        isAuthenticated: true,
      });
    } catch (error) {
      return {
        isAuthenticated: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  const register = async (details) => {
    try {
      const response = await api.post("/register", details);
      return persistUser({
        ...response.data.user,
        token: response.data.token,
        isAuthenticated: true,
      });
    } catch (error) {
      return {
        isAuthenticated: false,
        message: error.response?.data?.message || "Registration failed"
      };
    }
  };

  const updateUserLocally = (patch) => {
    persistUser({ ...user, ...patch });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser({ id: '', name: '', role: '', email: '', phone: '', location: '', token: '', isAuthenticated: false });
  };

  const value = useMemo(() => ({ user, login, register, logout, updateUserLocally }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
