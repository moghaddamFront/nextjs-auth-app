import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/types/user';
import { storage } from '@/utils/storage';
import { authApi } from '@/services/api';

interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (phone: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => boolean;
}

export const useAuth = (): UseAuthReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedUser = storage.getUser();
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const login = async (phone: string): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await authApi.getRandomUser();
      const userData = response.results[0];
      
      storage.setUser(userData);
      setUser(userData);
      
      router.push('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      throw new Error('خطا در ورود. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    storage.removeUser();
    setUser(null);
    router.push('/auth');
  };

  const checkAuth = (): boolean => {
    return storage.isAuthenticated();
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    checkAuth
  };
};
