'use client';

import { ColumnDef } from '@tanstack/react-table';
import { BlacklistItem } from '@/types/blacklist.types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

interface ColumnsProps {
  onEdit: (item: BlacklistItem) => void;
  onDelete: (id: number) => void;
}

export const createColumns = ({ onEdit, onDelete }: ColumnsProps): ColumnDef<BlacklistItem>[] => [
  {
    accessorKey: 'Adi',
    header: 'Ad',
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue('Adi') || '-'}</div>
    ),
  },
  {
    accessorKey: 'Soy',
    header: 'Soyad',
    cell: ({ row }) => row.getValue('Soy') || '-',
  },
  {
    accessorKey: 'Tcno',
    header: 'TC No',
    cell: ({ row }) => row.getValue('Tcno') || '-',
  },
  {
    accessorKey: 'Kimlik_no',
    header: 'Kimlik No',
    cell: ({ row }) => row.getValue('Kimlik_no') || '-',
  },
  {
    accessorKey: 'Dogum_tarihi',
    header: 'Doğum Tarihi',
    cell: ({ row }) => {
      const date = row.getValue('Dogum_tarihi') as string;
      if (!date) return '-';
      try {
        return format(new Date(date), 'dd.MM.yyyy');
      } catch {
        return date;
      }
    },
  },
  {
    accessorKey: 'ULke Adı',
    header: 'Milliyet',
    cell: ({ row }) => {
      const miliyet = row.getValue('ULke Adı') as string;
      return miliyet ? <Badge variant="outline">{miliyet}</Badge> : '-';
    },
  },
  {
    accessorKey: 'Sistem_grubu',
    header: 'Grup',
    cell: ({ row }) => row.getValue('Sistem_grubu') || '-',
  },
  {
    accessorKey: 'Aciklama',
    header: 'Açıklama',
    cell: ({ row }) => {
      const aciklama = row.getValue('Aciklama') as string;
      return (
        <div className="max-w-[200px] truncate" title={aciklama}>
          {aciklama || '-'}
        </div>
      );
    },
  },
  {
    id: 'actions',
    header: 'İşlemler',
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(item)}
            title="Düzenle"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(item.Id)}
            title="Sil"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      );
    },
  },
];
