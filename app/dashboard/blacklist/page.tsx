'use client';

import { useState, useMemo } from 'react';
import { BlacklistItem } from '@/types/blacklist.types';
import {
  useBlacklistSearch,
  useBlacklistCreate,
  useBlacklistUpdate,
  useBlacklistDelete,
} from '@/lib/hooks/use-blacklist';
import { useDebouncedValue } from '@/lib/hooks/use-debounced-value';
import { usePagination } from '@/lib/hooks/use-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchForm, AdvancedFilters } from './_components/search-form';
import { BlacklistTable } from './_components/blacklist-table';
import { BlacklistDialog } from './_components/blacklist-dialog';
import { Plus, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function BlacklistPage() {
  const [filters, setFilters] = useState<AdvancedFilters>({
    adi: '',
    soy: '',
    tcno: '',
    kimlikNo: '',
    ulke: '',
    aciklama: '',
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editData, setEditData] = useState<BlacklistItem | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const debouncedFilters = useDebouncedValue(filters, 300);

  const { data: allData, isLoading: isSearching } = useBlacklistSearch({
    Adi: 'ALL?',
    Tip: 9,
  });

  const filteredData = useMemo(() => {
    if (!allData) return [];

    return allData.filter((item) => {
      const adi = item.Adi?.toLowerCase() || '';
      const soy = item.Soy?.toLowerCase() || '';
      const tcno = item.Tcno?.toLowerCase() || '';
      const kimlikNo = item.Kimlik_no?.toLowerCase() || '';
      const ulke = item['ULke Adı']?.toLowerCase() || '';
      const aciklama = item.Aciklama?.toLowerCase() || '';

      const matchesAdi = !debouncedFilters.adi || adi.includes(debouncedFilters.adi.toLowerCase());
      const matchesSoy = !debouncedFilters.soy || soy.includes(debouncedFilters.soy.toLowerCase());
      const matchesTcno = !debouncedFilters.tcno || tcno.includes(debouncedFilters.tcno.toLowerCase());
      const matchesKimlikNo = !debouncedFilters.kimlikNo || kimlikNo.includes(debouncedFilters.kimlikNo.toLowerCase());
      const matchesUlke = !debouncedFilters.ulke || ulke.includes(debouncedFilters.ulke.toLowerCase());
      const matchesAciklama = !debouncedFilters.aciklama || aciklama.includes(debouncedFilters.aciklama.toLowerCase());

      return matchesAdi && matchesSoy && matchesTcno && matchesKimlikNo && matchesUlke && matchesAciklama;
    });
  }, [allData, debouncedFilters]);

  const {
    paginatedData,
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    nextPage,
    previousPage,
  } = usePagination(filteredData, { itemsPerPage: 20 });

  const createMutation = useBlacklistCreate();
  const updateMutation = useBlacklistUpdate();
  const deleteMutation = useBlacklistDelete();

  const handleFiltersChange = (newFilters: AdvancedFilters) => {
    setFilters(newFilters);
  };

  const handleAdd = () => {
    setEditData(null);
    setDialogOpen(true);
  };

  const handleEdit = (item: BlacklistItem) => {
    setEditData(item);
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId, {
        onSuccess: () => {
          setDeleteId(null);
        },
      });
    }
  };

  const handleSubmit = (data: any) => {
    if (editData) {
      updateMutation.mutate(
        { ...data, Id: editData.Id },
        {
          onSuccess: () => {
            setDialogOpen(false);
            setEditData(null);
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setDialogOpen(false);
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blacklist Yönetimi</h1>
          <p className="text-muted-foreground">
            Kara liste kayıtlarını görüntüleyin ve yönetin
          </p>
        </div>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" />
          Yeni Kayıt
        </Button>
      </div>

      <SearchForm onFiltersChange={handleFiltersChange} isLoading={isSearching} />

      <Card>
        <CardHeader>
          <CardTitle>Kayıtlar</CardTitle>
          <CardDescription>
            Toplam {allData?.length || 0} kayıttan {filteredData.length} kayıt gösteriliyor
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSearching ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              <BlacklistTable
                data={paginatedData}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
              {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={previousPage}
                    disabled={!hasPreviousPage}
                  >
                    Önceki
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Sayfa {currentPage} / {totalPages} ({filteredData.length} kayıt)
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={nextPage}
                    disabled={!hasNextPage}
                  >
                    Sonraki
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <BlacklistDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmit}
        editData={editData}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Emin misiniz?</AlertDialogTitle>
            <AlertDialogDescription>
              Bu kaydı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} disabled={deleteMutation.isPending}>
              {deleteMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
