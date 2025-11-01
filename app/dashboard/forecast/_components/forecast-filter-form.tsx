'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forecastSchema, type ForecastFormData } from '@/lib/validations/forecast.schema';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Search } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface ForecastFilterFormProps {
  onFilter: (data: ForecastFormData) => void;
  isLoading?: boolean;
}

export function ForecastFilterForm({ onFilter, isLoading }: ForecastFilterFormProps) {
  const form = useForm<ForecastFormData>({
    resolver: zodResolver(forecastSchema),
    defaultValues: {
      xBas_Tar: '',
      xBit_Tar: '',
      xRez_Sirket: 9,
      xtip: 1,
      kon1: 'ALL',
      kon2: 'BB',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onFilter)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="xBas_Tar"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Başlangıç Tarihi</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(new Date(field.value), 'PPP', { locale: tr })
                        ) : (
                          <span>Tarih seçin</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) => field.onChange(date ? format(date, 'yyyy-MM-dd') : '')}
                      disabled={isLoading}
                      initialFocus
                      captionLayout="dropdown"
                      fromYear={2020}
                      toYear={2030}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="xBit_Tar"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Bitiş Tarihi</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          'pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(new Date(field.value), 'PPP', { locale: tr })
                        ) : (
                          <span>Tarih seçin</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) => field.onChange(date ? format(date, 'yyyy-MM-dd') : '')}
                      disabled={isLoading}
                      initialFocus
                      captionLayout="dropdown"
                      fromYear={2020}
                      toYear={2030}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="xRez_Sirket"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Şirket/Otel Kodu</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    value={field.value || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === '' ? '' : parseInt(val));
                    }}
                    onBlur={(e) => {
                      if (e.target.value === '') {
                        field.onChange(9);
                      }
                      field.onBlur();
                    }}
                    disabled={isLoading}
                    placeholder="Örn: 9"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="xtip"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Rapor Tipi</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    value={field.value || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      field.onChange(val === '' ? '' : parseInt(val));
                    }}
                    onBlur={(e) => {
                      if (e.target.value === '') {
                        field.onChange(1);
                      }
                      field.onBlur();
                    }}
                    disabled={isLoading}
                    placeholder="1: Günlük"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="kon1"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Oda Tipi</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                  <FormControl className="w-full">
                    <SelectTrigger>
                      <SelectValue placeholder="Oda tipi seçin" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ALL">Tüm Odalar</SelectItem>
                    <SelectItem value="STANDARD">Standard</SelectItem>
                    <SelectItem value="DELUXE">Deluxe</SelectItem>
                    <SelectItem value="SUITE">Suite</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>
                  Filtrelemek istediğiniz oda tipini seçin
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="kon2"
            render={({ field }) => (
              <FormItem className="flex flex-col space-y-2">
                <FormLabel>Pansiyon Tipi</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                  <FormControl className="w-full">
                    <SelectTrigger>
                      <SelectValue placeholder="Pansiyon tipi seçin" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="RO">Sadece Oda (Room Only)</SelectItem>
                    <SelectItem value="BB">Oda Kahvaltı (Bed & Breakfast)</SelectItem>
                    <SelectItem value="HB">Yarım Pansiyon (Half Board)</SelectItem>
                    <SelectItem value="FB">Tam Pansiyon (Full Board)</SelectItem>
                    <SelectItem value="AI">Her Şey Dahil (All Inclusive)</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>
                  Filtrelemek istediğiniz pansiyon tipini seçin
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
          <Search className="mr-2 h-4 w-4" />
          Verileri Getir
        </Button>
      </form>
    </Form>
  );
}
