import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/apiService';
import { STORAGE_KEYS } from '../constants';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Initialize user session
   */
  useEffect(() => {
    const initializeUser = async () => {
      if (token) {
        try {
          const currentUser = await authService.getMe();
          setUser(currentUser);
          setError(null);
        } catch (err) {
          console.error('Failed to fetch current user:', err);
          // Token might be invalid, clear it
          setToken(null);
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          setError('Session expired. Please log in again.');
        }
      }
      setLoading(false);
    };

    initializeUser();
  }, [token]);

  /**
   * Login handler
   */
  const login = useCallback((userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    localStorage.setItem(STORAGE_KEYS.TOKEN, authToken);
    setError(null);
  }, []);

  /**
   * Logout handler
   */
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    authService.logout();
    setError(null);
  }, []);

  /**
   * Update user data
   */
  const updateUser = useCallback((updatedUserData) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...updatedUserData,
    }));
  }, []);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user && !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};