import { z } from 'zod';

export const forecastSchema = z.object({
  xBas_Tar: z.string().min(1, 'Başlangıç tarihi gereklidir'),
  xBit_Tar: z.string().min(1, 'Bitiş tarihi gereklidir'),
  xRez_Sirket: z.number(),
  xtip: z.number(),
  kon1: z.string(),
  kon2: z.string(),
});

export type ForecastFormData = z.infer<typeof forecastSchema>;
