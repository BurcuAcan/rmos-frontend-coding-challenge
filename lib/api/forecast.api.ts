import { frontClient } from './client';
import { API_ENDPOINTS } from '@/config/constants';
import type {
  ForecastRequest,
  ForecastDataItem,
} from '@/types/forecast.types';

export const forecastApi = {
  getForecast: async (params: ForecastRequest): Promise<ForecastDataItem[]> => {
    const response = await frontClient.post(API_ENDPOINTS.FORECAST, params);
    const data = response.data as any;
    
    if (data?.isSucceded === false) {
      const errorMessage = data?.message || 'Forecast verileri alınırken bir hata oluştu';
      throw new Error(errorMessage);
    }
    
    if (data?.isSucceded && data?.value && Array.isArray(data.value)) {
      return data.value;
    }
    
    throw new Error('Beklenmeyen API yanıtı alındı');
  },
};
