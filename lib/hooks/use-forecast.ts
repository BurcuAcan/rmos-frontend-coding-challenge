import { useQuery } from '@tanstack/react-query';
import { forecastApi } from '@/lib/api/forecast.api';
import { QUERY_KEYS } from '@/config/constants';
import type { ForecastRequest } from '@/types/forecast.types';

export function useForecast(params: ForecastRequest | null, options?: { enabled?: boolean; queryKey?: number }) {
  return useQuery({
    queryKey: [QUERY_KEYS.FORECAST, params, options?.queryKey],
    queryFn: () => forecastApi.getForecast(params!),
    enabled: options?.enabled !== undefined ? options.enabled : !!params,
  });
}
