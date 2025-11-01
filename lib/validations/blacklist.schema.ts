import { z } from 'zod';

export const blacklistSchema = z.object({
  Adi: z.string().min(1, 'Ad gereklidir'),
  Soy: z.string().min(1, 'Soyad gereklidir'),
  Tcon: z.string()
    .optional()
    .or(z.literal(''))
    .refine((val) => {
      if (!val || val === '') return true;
      const tcRegex = /^[1-9][0-9]{10}$/;
      const passportRegex = /^[A-Z0-9]{6,9}$/;
      return tcRegex.test(val) || passportRegex.test(val);
    }, 'Geçerli bir TC No (11 haneli) veya Pasaport No giriniz'),
  KimlikNo: z.string()
    .optional()
    .or(z.literal(''))
    .refine((val) => {
      if (!val || val === '') return true;
      return /^[A-Z][0-9]{8}$/.test(val);
    }, 'Geçerli bir kimlik seri no giriniz (örn: M12345678)'),
  DogumTarih: z.string()
    .optional()
    .or(z.literal(''))
    .refine((val) => {
      if (!val || val === '') return true;
      const selectedDate = new Date(val);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate <= today;
    }, 'Doğum tarihi bugünden ileri olamaz'),
  Aciklama: z.string().optional().or(z.literal('')),
  Grubu: z.string().optional().or(z.literal('')),
  Miliyet: z.string().optional().or(z.literal('')),
});

export const blacklistSearchSchema = z.object({
  Adi: z.string(),
  Tip: z.number(),
});

export type BlacklistFormData = z.infer<typeof blacklistSchema>;
export type BlacklistSearchFormData = z.infer<typeof blacklistSearchSchema>;
