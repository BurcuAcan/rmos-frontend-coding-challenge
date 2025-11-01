import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import type { ApiError } from '@/types/api.types';
import { toast } from 'sonner';

const baseClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

const frontClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FRONT_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
};

const REDIRECT_DELAY_MS = 1500;
const TOAST_DURATION_MS = 3000;
const DEFAULT_401_MESSAGE = 'Kullanıcı adı veya şifre hatalı. Lütfen tekrar deneyin.';

const extractErrorMessage = (responseData: unknown): string => {
  if (typeof responseData === 'string' && responseData.trim()) {
    return responseData.trim();
  }
  
  if (responseData && typeof responseData === 'object') {
    const data = responseData as Record<string, unknown>;
    return (
      (data.message as string) ||
      (data.error as string) ||
      (data.error_description as string) ||
      (data.Message as string) ||
      (data.ErrorMessage as string) ||
      ''
    );
  }
  
  return '';
};

const clearAuthData = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('auth-storage');
  }
};

const responseErrorInterceptor = (error: AxiosError<unknown>): Promise<ApiError> => {
  if (error.response?.status === 401) {
    const errorMessage = extractErrorMessage(error.response.data) || 
                        error.response.statusText || 
                        DEFAULT_401_MESSAGE;
    
    if (typeof window !== 'undefined') {
      toast.error('Giriş Başarısız', {
        description: errorMessage,
        duration: TOAST_DURATION_MS,
      });
      
      setTimeout(() => {
        clearAuthData();
        window.location.href = '/auth/login';
      }, REDIRECT_DELAY_MS);
    }
  }

  const apiError: ApiError = {
    message: extractErrorMessage(error.response?.data) || error.message || 'Bir hata oluştu',
    status: error.response?.status || 500,
    errors: (error.response?.data as Record<string, unknown>)?.errors as Record<string, string[]>,
    code: error.code,
  };

  return Promise.reject(apiError);
};

[baseClient, frontClient].forEach((client) => {
  client.interceptors.request.use(requestInterceptor, (error) => Promise.reject(error));
  client.interceptors.response.use(
    (response) => response,
    responseErrorInterceptor
  );
});

export { baseClient, frontClient };
