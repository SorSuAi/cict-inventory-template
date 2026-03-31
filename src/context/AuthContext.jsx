import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dashboard_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('dashboard_user', JSON.stringify(user));
    else localStorage.removeItem('dashboard_user');
  }, [user]);

  const login = (email, password) => {
    // Both are staff, but one is a manager/admin
    if (email === 'admin@system.com' && password === 'admin123') {
      setUser({ name: 'System Manager', role: 'admin', email });
      return true;
    } else if (email === 'staff@system.com' && password === 'staff123') {
      setUser({ name: 'Warehouse Staff', role: 'staff', email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};