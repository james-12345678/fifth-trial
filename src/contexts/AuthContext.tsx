// ULTIMATE SOLUTION: No React hooks at all - pure JavaScript state management
import { createContext, useContext } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

// Global state management - no React hooks needed
let globalUser: User | null = null;
let globalIsLoading = true;
let forceUpdateCounter = 0;

// Initialize from localStorage immediately
try {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    globalUser = JSON.parse(storedUser);
  }
} catch (error) {
  localStorage.removeItem("user");
}
globalIsLoading = false;

const login = async (email: string, password: string): Promise<boolean> => {
  globalIsLoading = true;

  try {
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: "James Mbithi",
    };

    localStorage.setItem("user", JSON.stringify(userData));
    globalUser = userData;
    globalIsLoading = false;
    return true;
  } catch (error) {
    globalIsLoading = false;
    return false;
  }
};

const signup = async (name: string, email: string, password: string): Promise<boolean> => {
  globalIsLoading = true;

  try {
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    globalUser = userData;
    globalIsLoading = false;
    return true;
  } catch (error) {
    globalIsLoading = false;
    return false;
  }
};

const logout = () => {
  localStorage.removeItem("user");
  globalUser = null;
};

// Static auth value - no reactive updates needed for this simple app
const authValue: AuthContextType = {
  get user() { return globalUser; },
  get isLoading() { return globalIsLoading; },
  login,
  signup,
  logout,
};

const AuthContext = createContext<AuthContextType>(authValue);

export const useAuth = (): AuthContextType => {
  return useContext(AuthContext) || authValue;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

// Simple provider that just passes the static value
export const AuthProvider = ({ children }: AuthProviderProps) => {
  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};
