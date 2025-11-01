import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blacklistApi } from '@/lib/api/blacklist.api';
import { QUERY_KEYS, DB_ID } from '@/config/constants';
import type {
  BlacklistSearchRequest,
  BlacklistCreateRequest,
  BlacklistUpdateRequest,
} from '@/types/blacklist.types';
import { toast } from 'sonner';

export function useBlacklistSearch(searchParams: Omit<BlacklistSearchRequest, 'db_Id'>) {
  return useQuery({
    queryKey: [QUERY_KEYS.BLACKLIST, searchParams],
    queryFn: () =>
      blacklistApi.search({
        ...searchParams,
        db_Id: DB_ID.DEFAULT,
      }),
    enabled: !!searchParams.Adi,
  });
}

export function useBlacklistCreate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<BlacklistCreateRequest, 'db_Id' | 'Id'>) =>
      blacklistApi.create({
        ...data,
        db_Id: DB_ID.DEFAULT,
        Id: 0,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BLACKLIST] });
      toast.success('Kayıt başarıyla eklendi');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Kayıt eklenirken hata oluştu');
    },
  });
}

export function useBlacklistUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<BlacklistUpdateRequest, 'db_Id'>) =>
      blacklistApi.update({
        ...data,
        db_Id: DB_ID.DEFAULT,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BLACKLIST] });
      toast.success('Kayıt başarıyla güncellendi');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Kayıt güncellenirken hata oluştu');
    },
  });
}

export function useBlacklistDelete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      blacklistApi.delete({
        db_Id: DB_ID.DEFAULT,
        Id: id,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.BLACKLIST] });
      toast.success('Kayıt başarıyla silindi');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Kayıt silinirken hata oluştu');
    },
  });
}
