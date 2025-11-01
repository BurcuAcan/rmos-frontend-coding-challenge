'use client';

import { useState, useEffect, useMemo } from 'react';
import { ForecastFormData } from '@/lib/validations/forecast.schema';
import { useForecast } from '@/lib/hooks/use-forecast';
import { DB_ID } from '@/config/constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastFilterForm } from './_components/forecast-filter-form';
import { ForecastTable } from './_components/forecast-table';
import { ForecastCharts } from './_components/forecast-charts';
import { ForecastSummary } from '@/app/dashboard/forecast/_components/forecast-summary';
import { Loader2, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

export default function ForecastPage() {
  const [filterParams, setFilterParams] = useState<ForecastFormData | null>(null);
  const [queryKey, setQueryKey] = useState(0);

  const apiParams = useMemo(() => {
    if (!filterParams) return null;

    return {
      db_Id: DB_ID.DEFAULT,
      xRez_Sirket: filterParams.xRez_Sirket,
      xBas_Tar: filterParams.xBas_Tar,
      xBit_Tar: filterParams.xBit_Tar,
      xtip: filterParams.xtip,
      kon1: filterParams.kon1,
      kon2: filterParams.kon2,
      xchkFis_Fazla_otel_10: 0,
      bas_Yil: 2022,
      bit_Yil: 2022,
      fisrci_Kapalioda_10: 0,
      xRez_C_W: 'C' as const,
      xSistem_Tarihi: '2024-01-01',
      xAlis_Tarihi: '2024-01-01',
      sistem_Bas1: '2020-01-01',
      sistem_Bit1: '2029-01-01',
      pmdahil_10: 0,
      tip_1: '001',
      xFis_Bela_tutar_10: 0,
      trace_Dus_10: 0,
      cev_01: null,
    };
  }, [filterParams]);

  const { data: forecastData, isLoading, error } = useForecast(
    apiParams,
    { enabled: !!apiParams, queryKey }
  );

  useEffect(() => {
    if (error) {
      toast.error('Hata', {
        description: error instanceof Error ? error.message : 'Forecast verileri alınırken bir hata oluştu',
      });
    }
  }, [error]);

  const handleFilter = (data: ForecastFormData) => {
    setFilterParams(data);
    setQueryKey(prev => prev + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Forecast Analizi</h1>
          <p className="text-muted-foreground">
            Rezervasyon tahminleri ve doluluk oranlarını görüntüleyin
          </p>
        </div>
        <TrendingUp className="h-8 w-8 text-muted-foreground" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filtreler</CardTitle>
          <CardDescription>
            Tarih aralığı ve diğer kriterleri seçerek forecast verilerini görüntüleyin
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ForecastFilterForm onFilter={handleFilter} isLoading={isLoading} />
        </CardContent>
      </Card>

      {filterParams && (
        <>
          {isLoading ? (
            <Card>
              <CardContent className="flex items-center justify-center py-16">
                <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />
              </CardContent>
            </Card>
          ) : forecastData && forecastData.length > 0 ? (
            <>
              <ForecastSummary data={forecastData} />
              <ForecastCharts data={forecastData} />
              <ForecastTable data={forecastData} />
            </>
          ) : !error ? (
            <Card>
              <CardContent className="flex items-center justify-center py-16">
                <p className="text-muted-foreground">
                  Seçili kriterlere uygun forecast verisi bulunamadı
                </p>
              </CardContent>
            </Card>
          ) : null}
        </>
      )}

      {!filterParams && (
        <Card>
          <CardContent className="flex items-center justify-center py-16">
            <p className="text-muted-foreground">
              Forecast verilerini görüntülemek için yukarıdaki filtreleri kullanın
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
