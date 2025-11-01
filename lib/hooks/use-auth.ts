import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api/auth.api';
import { useAuthStore } from '@/store/auth-store';
import type { LoginRequest } from '@/types/auth.types';
import { toast } from 'sonner';

export function useLogin() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authApi.login(credentials),
    onSuccess: (user) => {
      setAuth(user, user.token);
      toast.success('Giriş başarılı!');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      if (error.status !== 401) {
        const errorMessage = error.message || 'Giriş başarısız oldu';
        toast.error('Hata', {
          description: errorMessage,
        });
      }
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return () => {
    authApi.logout();
    logout();
    toast.success('Çıkış yapıldı');
    router.push('/auth/login');
  };
}
