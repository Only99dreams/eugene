// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));
  const [adminPhone, setAdminPhone] = useState(localStorage.getItem('adminPhone'));
  const [loading, setLoading] = useState(true);

  const login = (token, phone) => {
    localStorage.setItem('adminToken', token);
    localStorage.setItem('adminPhone', phone);
    setToken(token);
    setAdminPhone(phone);
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminPhone');
    setToken(null);
    setAdminPhone(null);
  };

  // Validate token on load
  useEffect(() => {
    const validate = async () => {
      if (token) {
        try {
          await api.get('/api/admin/verifications');
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    validate();
  }, []);

  return (
    <AuthContext.Provider value={{ token, adminPhone, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};