import React, { createContext, useContext, useState, useEffect } from 'react';
import { currentUser, adminUser } from '../data/mock';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aria_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [toasts, setToasts] = useState([]);
  const [savedConversations, setSavedConversations] = useState(() => {
    try { return JSON.parse(localStorage.getItem('aria_saved') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    if (user) localStorage.setItem('aria_user', JSON.stringify(user));
    else localStorage.removeItem('aria_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aria_saved', JSON.stringify(savedConversations));
  }, [savedConversations]);

  const login = (email, role = 'user') => {
    const base = role === 'admin' ? adminUser : currentUser;
    const u = { ...base, email: email || base.email };
    setUser(u);
    return u;
  };
  const logout = () => setUser(null);

  const toast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };

  const toggleSave = (id) => {
    setSavedConversations((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  };

  return (
    <AppContext.Provider value={{ user, login, logout, toast, toasts, savedConversations, toggleSave }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
