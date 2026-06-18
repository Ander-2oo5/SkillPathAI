import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router';

interface User {
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulación de login - en producción esto haría una llamada a API
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      name: 'Usuario',
      email: email
    });
  };

  const signup = async (name: string, email: string, password: string) => {
    // Simulación de registro - en producción esto haría una llamada a API
    await new Promise(resolve => setTimeout(resolve, 500));

    setUser({
      name: name,
      email: email
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
