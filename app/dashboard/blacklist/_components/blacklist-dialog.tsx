'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { blacklistSchema, type BlacklistFormData } from '@/lib/validations/blacklist.schema';
import { BlacklistItem } from '@/types/blacklist.types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

interface BlacklistDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: BlacklistFormData & { Id?: number }) => void;
  editData?: BlacklistItem | null;
  isLoading?: boolean;
}

export function BlacklistDialog({
  open,
  onOpenChange,
  onSubmit,
  editData,
  isLoading,
}: BlacklistDialogProps) {
  const form = useForm<BlacklistFormData>({
    resolver: zodResolver(blacklistSchema),
    defaultValues: {
      Adi: '',
      Soy: '',
      Tcon: '',
      KimlikNo: '',
      DogumTarih: '',
      Aciklama: '',
      Grubu: '',
      Miliyet: '',
    },
  });

  useEffect(() => {
    if (editData) {
      let formattedDate = '';
      if (editData.Dogum_tarihi) {
        try {
          const date = new Date(editData.Dogum_tarihi);
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          formattedDate = `${year}-${month}-${day}`;
        } catch {
          formattedDate = '';
        }
      }

      form.reset({
        Adi: editData.Adi || '',
        Soy: editData.Soy || '',
        Tcon: editData.Tcno || '',
        KimlikNo: editData.Kimlik_no || '',
        DogumTarih: formattedDate,
        Aciklama: editData.Aciklama || '',
        Grubu: editData.Sistem_grubu || '',
        Miliyet: editData['ULke Adı'] || '',
      });
    } else {
      form.reset({
        Adi: '',
        Soy: '',
        Tcon: '',
        KimlikNo: '',
        DogumTarih: '',
        Aciklama: '',
        Grubu: '',
        Miliyet: '',
      });
    }
  }, [editData, form]);

  const handleSubmit = (data: BlacklistFormData) => {
    const mappedData: any = {
      Adi: data.Adi,
      Soy: data.Soy,
      Aciklama: data.Aciklama || '',
    };

    if (data.Tcon) mappedData.Tcno = data.Tcon;
    if (data.KimlikNo) mappedData.Kimlik_no = data.KimlikNo;
    if (data.DogumTarih) mappedData.Dogum_tarihi = data.DogumTarih;
    if (data.Grubu) mappedData.Sistem_grubu = data.Grubu;
    if (data.Miliyet) mappedData['ULke Adı'] = data.Miliyet;

    onSubmit({
      ...mappedData,
      Id: editData?.Id,
    });

    form.reset({
      Adi: '',
      Soy: '',
      Tcon: '',
      KimlikNo: '',
      DogumTarih: '',
      Aciklama: '',
      Grubu: '',
      Miliyet: '',
    });
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && !editData) {
      form.reset({
        Adi: '',
        Soy: '',
        Tcon: '',
        KimlikNo: '',
        DogumTarih: '',
        Aciklama: '',
        Grubu: '',
        Miliyet: '',
      });
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editData ? 'Kayıt Düzenle' : 'Yeni Kayıt Ekle'}
          </DialogTitle>
          <DialogDescription>
            Kara liste kaydı {editData ? 'düzenleyin' : 'ekleyin'}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="Adi"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ad *</FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Soy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soyad *</FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Tcon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>TC No</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isLoading}
                        placeholder="11 haneli TC veya Pasaport No"
                        maxLength={11}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="KimlikNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kimlik Seri No</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isLoading}
                        placeholder="Örn: M12345678"
                        maxLength={9}
                        style={{ textTransform: 'uppercase' }}
                        onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="DogumTarih"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Doğum Tarihi</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        disabled={isLoading}
                        max={new Date().toISOString().split('T')[0]}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Miliyet"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Milliyet</FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="Grubu"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Grup</FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="Aciklama"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Açıklama</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      disabled={isLoading}
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={isLoading}
              >
                İptal
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editData ? 'Güncelle' : 'Ekle'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
