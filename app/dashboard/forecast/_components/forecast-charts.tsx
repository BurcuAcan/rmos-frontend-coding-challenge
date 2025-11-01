'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastDataItem } from '@/types/forecast.types';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts';

interface ForecastChartsProps {
  data: ForecastDataItem[];
}

export function ForecastCharts({ data }: ForecastChartsProps) {
  if (!data || data.length === 0) {
    return null;
  }

  const formattedData = data.map((item) => ({
    tarih: item['Gun Tarih'] || item['Tarih'],
    mevcut: item['Mevcut'] || 0,
    satilan: item['Oda'] || 0,
    kalan: item['Kalan_1'] || 0,
    doluluk: ((item['Yüzde%'] || 0) as number) * 100,
    gelir: item['Package Tutar'] || 0,
    pax: item['Pax'] || 0,
    yetiskin: item['Yetişkin'] || 0,
    cocuk: item['Çocuk'] || 0,
  }));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Oda Doluluk Analizi</CardTitle>
          <CardDescription>Mevcut, satılan ve kalan oda sayıları</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={formattedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="tarih"
                angle={-45}
                textAnchor="end"
                height={100}
                fontSize={11}
              />
              <YAxis yAxisId="left" fontSize={12} />
              <YAxis yAxisId="right" orientation="right" fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="satilan" fill="#3b82f6" name="Satılan Oda" />
              <Bar yAxisId="left" dataKey="kalan" fill="#94a3b8" name="Kalan Oda" />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="doluluk"
                stroke="#10b981"
                strokeWidth={3}
                name="Doluluk %"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Gelir Trendi</CardTitle>
          <CardDescription>Günlük package tutar değişimi</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={formattedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="tarih"
                angle={-45}
                textAnchor="end"
                height={100}
                fontSize={11}
              />
              <YAxis fontSize={12} />
              <Tooltip
                formatter={(value: any) =>
                  `₺${Number(value).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}`
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="gelir"
                stroke="#f59e0b"
                strokeWidth={2}
                name="Package Tutar"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Misafir Sayıları</CardTitle>
            <CardDescription>Günlük toplam misafir (Pax)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={formattedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="tarih"
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  fontSize={10}
                />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey="yetiskin" fill="#3b82f6" name="Yetişkin" stackId="a" />
                <Bar dataKey="cocuk" fill="#f59e0b" name="Çocuk" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Doluluk Oranı Trendi</CardTitle>
            <CardDescription>Günlük doluluk yüzdesi</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={formattedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="tarih"
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  fontSize={10}
                />
                <YAxis fontSize={12} domain={[0, 100]} />
                <Tooltip formatter={(value: any) => `${Number(value).toFixed(1)}%`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="doluluk"
                  stroke="#10b981"
                  strokeWidth={3}
                  name="Doluluk %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
