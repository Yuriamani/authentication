import { createContext, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { refresh } = useAuth();

  useEffect(() => {
    refresh()
  }, []);

  return (
    <AppContext.Provider value={{ }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);