import { z } from 'zod';

export const loginSchema = z.object({
  userName: z.string().min(1, 'Kullanıcı adı gereklidir'),
  password: z.string().min(1, 'Şifre gereklidir'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
