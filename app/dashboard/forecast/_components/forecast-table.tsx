'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ForecastDataItem } from '@/types/forecast.types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/lib/hooks/use-pagination';

interface ForecastTableProps {
  data: ForecastDataItem[];
}

export function ForecastTable({ data }: ForecastTableProps) {
  const [showAllColumns, setShowAllColumns] = useState(false);
  const {
    paginatedData,
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    nextPage,
    previousPage,
    startIndex,
    endIndex,
    totalItems,
  } = usePagination(data || [], { itemsPerPage: 30 });

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-center text-muted-foreground">Veri bulunamadı</p>
        </CardContent>
      </Card>
    );
  }

  const importantColumns = [
    'Gun Tarih',
    'Mevcut',
    'Oda',
    'Pax',
    'Yetişkin',
    'Çocuk',
    'Yüzde%',
    'Brut Tutar',
    'Forecast',
    'Forecast Gelir',
    'Kalan_1',
  ];

  const allColumns = Object.keys(data[0]);

  const availableImportantColumns = importantColumns.filter(col => allColumns.includes(col));
  const columnsToShow = showAllColumns ? allColumns : availableImportantColumns;

  const formatValue = (key: string, value: any) => {
    if (value === null || value === undefined) return '-';

    if (key === 'Gun Tarih') {
      return value;
    }

    if (key.includes('%') || key.includes('Yüzde')) {
      const num = typeof value === 'number' ? value : parseFloat(value);
      return !isNaN(num) ? `%${(num * 100).toFixed(2)}` : value;
    }

    if (key.includes('Tutar') || key.includes('Gelir')) {
      const num = typeof value === 'number' ? value : parseFloat(value);
      return !isNaN(num) ? `₺${num.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}` : value;
    }

    return String(value);
  };

  const getOccupancyBadge = (value: any) => {
    const rate = typeof value === 'number' ? value : parseFloat(value);
    if (isNaN(rate)) return null;

    const percent = rate * 100;
    let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default';

    if (percent >= 80) variant = 'default';
    else if (percent >= 50) variant = 'secondary';
    else variant = 'outline';

    return <Badge variant={variant}>{percent.toFixed(1)}%</Badge>;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-xl sm:text-2xl">Forecast Verileri - Detaylı Tablo</CardTitle>
            <CardDescription className="mt-1.5 text-xs sm:text-sm">
              <span className="block sm:inline">Toplam {totalItems} gün</span>
              <span className="hidden sm:inline"> • </span>
              <span className="block sm:inline">Sayfa {currentPage}/{totalPages}</span>
              <span className="hidden sm:inline"> • </span>
              <span className="block sm:inline">{startIndex}-{endIndex} arası</span>
              <span className="hidden sm:inline"> • </span>
              <span className="block sm:inline">{columnsToShow.length}/{allColumns.length} kolon</span>
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAllColumns(!showAllColumns)}
            className="w-full sm:w-auto"
          >
            {showAllColumns ? (
              <>
                <ChevronUp className="mr-2 h-4 w-4" />
                Önemli Kolonlar
              </>
            ) : (
              <>
                <ChevronDown className="mr-2 h-4 w-4" />
                Tüm Kolonlar ({allColumns.length})
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="overflow-hidden">
        <div className="rounded-md border overflow-x-auto w-full">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                {columnsToShow.map((col) => (
                  <TableHead key={col} className="whitespace-nowrap font-semibold">
                    {col}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedData.map((row, idx) => (
                <TableRow key={idx}>
                  {columnsToShow.map((col) => (
                    <TableCell key={col} className="whitespace-nowrap">
                      {col === 'Yüzde%' ? (
                        getOccupancyBadge(row[col])
                      ) : (
                        formatValue(col, row[col])
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {totalPages > 1 && (
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted-foreground text-center sm:text-left">
              <span className="font-medium">{startIndex}</span>-<span className="font-medium">{endIndex}</span> arası, toplam <span className="font-medium">{totalItems}</span> kayıt
            </div>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={previousPage}
                disabled={!hasPreviousPage}
                className="flex-1 sm:flex-none"
              >
                <ChevronLeft className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">Önceki</span>
              </Button>
              <div className="text-sm font-medium px-2 sm:px-3 whitespace-nowrap">
                Sayfa {currentPage} / {totalPages}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={nextPage}
                disabled={!hasNextPage}
                className="flex-1 sm:flex-none"
              >
                <span className="hidden sm:inline">Sonraki</span>
                <ChevronRight className="h-4 w-4 sm:ml-1" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
