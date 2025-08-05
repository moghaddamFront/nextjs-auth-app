import { User } from '@/types/user';

const AUTH_KEY = 'auth_user';

export const storage = {
  setUser: (user: User): void => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    }
  },

  getUser: (): User | null => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem(AUTH_KEY);
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  },

  removeUser: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_KEY);
    }
  },

  isAuthenticated: (): boolean => {
    return storage.getUser() !== null;
  }
};
