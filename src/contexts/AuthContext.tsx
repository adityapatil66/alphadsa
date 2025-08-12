import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  loginAsGuest: () => void;
  logout: () => void;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  updateProgress: (lessonId: string, completed: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const ADMIN_CREDENTIALS = {
  email: 'admin@dsakit.com',
  password: 'admin123'
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('dsakit_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const saveUser = (userData: User) => {
    setUser(userData);
    localStorage.setItem('dsakit_user', JSON.stringify(userData));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email && password) {
      const userData: User = {
        id: Math.random().toString(36),
        email,
        name: email.split('@')[0],
        isAdmin: false,
        isGuest: false,
        progress: {}
      };
      saveUser(userData);
      return true;
    }
    return false;
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    // Mock signup
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email && password && name) {
      const userData: User = {
        id: Math.random().toString(36),
        email,
        name,
        isAdmin: false,
        isGuest: false,
        progress: {}
      };
      saveUser(userData);
      return true;
    }
    return false;
  };

  const loginAsGuest = () => {
    const guestData: User = {
      id: 'guest',
      email: 'guest@dsakit.com',
      name: 'Guest User',
      isAdmin: false,
      isGuest: true,
      progress: {}
    };
    saveUser(guestData);
  };

  const adminLogin = async (email: string, password: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      const adminData: User = {
        id: 'admin',
        email,
        name: 'Admin',
        isAdmin: true,
        isGuest: false,
        progress: {}
      };
      saveUser(adminData);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dsakit_user');
  };

  const updateProgress = (lessonId: string, completed: boolean) => {
    if (user && !user.isGuest) {
      const updatedUser = {
        ...user,
        progress: {
          ...user.progress,
          [lessonId]: completed
        }
      };
      saveUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      loginAsGuest,
      logout,
      adminLogin,
      updateProgress
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
