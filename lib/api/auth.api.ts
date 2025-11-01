import { baseClient } from './client';
import { API_ENDPOINTS } from '@/config/constants';
import type { LoginRequest, User } from '@/types/auth.types';

export const authApi = {
  login: async (credentials: LoginRequest): Promise<User> => {
    const response = await baseClient.post<string>(
      API_ENDPOINTS.LOGIN,
      credentials
    );

    const token = response.data;

    const displayName = credentials.userName.includes('@')
      ? credentials.userName.split('@')[0]
      : credentials.userName;

    return {
      id: 0,
      userName: credentials.userName,
      adi: displayName,
      soyadi: '',
      token,
    };
  },

  logout: (): void => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('auth-storage');
    }
  },
};
