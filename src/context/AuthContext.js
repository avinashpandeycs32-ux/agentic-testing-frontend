import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem('access_token')
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    authAPI.me(token)
      .then((userData) => {
        setUser(userData);

        localStorage.setItem(
          'user',
          JSON.stringify(userData)
        );
      })
      .catch(() => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');

        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));

  }, [token]);

  const login = useCallback(async (tokenResp) => {

    localStorage.setItem(
      'access_token',
      tokenResp.access_token
    );

    setToken(tokenResp.access_token);

    const userData = await authAPI.me(
      tokenResp.access_token
    );

    setUser(userData);

    localStorage.setItem(
      'user',
      JSON.stringify(userData)
    );

    return userData;

  }, []);

  const logout = useCallback(() => {

    localStorage.removeItem('access_token');
    localStorage.removeItem('user');

    setToken(null);
    setUser(null);

  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        setUser,
        isAuthenticated: !!token && !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);