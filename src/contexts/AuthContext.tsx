import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  plan_type: 'FREE' | 'PRO';
}

interface AuthContextData {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isPro: boolean;
  login(email: string, password: string): Promise<void>;
  logout(): void;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isPro = user?.plan_type === 'PRO';

  useEffect(() => {
    async function loadStorageData() {
      try {
        const storedToken = await AsyncStorage.getItem('@token');
        const storedUser = await AsyncStorage.getItem('@user');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          
          // Opcional: Validar token com a API aqui
          // api.defaults.headers.Authorization = `Bearer ${storedToken}`;
        }
      } catch (error) {
        console.error('Erro ao carregar dados do storage:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadStorageData();
  }, []);

  async function login(email: string, password: string) {
    try {
      const response = await api.post('/auth/signin', { email, password });
      const { token: receivedToken, user: receivedUser } = response.data;

      setToken(receivedToken);
      setUser(receivedUser);

      await AsyncStorage.setItem('@token', receivedToken);
      await AsyncStorage.setItem('@user', JSON.stringify(receivedUser));
    } catch (error) {
      console.error('Erro no login:', error);
      throw error;
    }
  }

  async function logout() {
    try {
      await AsyncStorage.removeItem('@token');
      await AsyncStorage.removeItem('@user');
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error('Erro no logout:', error);
    }
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, isPro, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
