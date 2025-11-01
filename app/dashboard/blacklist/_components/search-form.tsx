'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Search, X, Filter } from 'lucide-react';

export interface AdvancedFilters {
  adi: string;
  soy: string;
  tcno: string;
  kimlikNo: string;
  ulke: string;
  aciklama: string;
}

interface SearchFormProps {
  onFiltersChange: (filters: AdvancedFilters) => void;
  isLoading?: boolean;
}

export function SearchForm({ onFiltersChange, isLoading }: SearchFormProps) {
  const [filters, setFilters] = useState<AdvancedFilters>({
    adi: '',
    soy: '',
    tcno: '',
    kimlikNo: '',
    ulke: '',
    aciklama: '',
  });

  const handleInputChange = (field: keyof AdvancedFilters, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleClear = () => {
    const emptyFilters: AdvancedFilters = {
      adi: '',
      soy: '',
      tcno: '',
      kimlikNo: '',
      ulke: '',
      aciklama: '',
    };
    setFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const hasActiveFilters = Object.values(filters).some((value) => value.length > 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Gelişmiş Filtreleme
            </CardTitle>
            <CardDescription>
              Kayıtları birden fazla kritere göre filtreleyin
            </CardDescription>
          </div>
          {hasActiveFilters && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClear}
              disabled={isLoading}
            >
              <X className="mr-2 h-4 w-4" />
              Temizle
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="filter-adi">Ad</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-adi"
                placeholder="Ad ara..."
                className="pl-10"
                value={filters.adi}
                onChange={(e) => handleInputChange('adi', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-soy">Soyad</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-soy"
                placeholder="Soyad ara..."
                className="pl-10"
                value={filters.soy}
                onChange={(e) => handleInputChange('soy', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-tcno">TC Kimlik No</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-tcno"
                placeholder="TC Kimlik No ara..."
                className="pl-10"
                value={filters.tcno}
                onChange={(e) => handleInputChange('tcno', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-kimlikNo">Kimlik Seri No</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-kimlikNo"
                placeholder="Kimlik Seri No ara..."
                className="pl-10"
                value={filters.kimlikNo}
                onChange={(e) => handleInputChange('kimlikNo', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-ulke">Ülke/Milliyet</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-ulke"
                placeholder="Ülke ara..."
                className="pl-10"
                value={filters.ulke}
                onChange={(e) => handleInputChange('ulke', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="filter-aciklama">Açıklama</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="filter-aciklama"
                placeholder="Açıklama ara..."
                className="pl-10"
                value={filters.aciklama}
                onChange={(e) => handleInputChange('aciklama', e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
