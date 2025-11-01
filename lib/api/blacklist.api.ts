import { frontClient } from './client';
import { API_ENDPOINTS } from '@/config/constants';
import type {
  BlacklistItem,
  BlacklistCreateRequest,
  BlacklistUpdateRequest,
  BlacklistDeleteRequest,
  BlacklistSearchRequest,
  BlacklistSearchResponse,
} from '@/types/blacklist.types';

export const blacklistApi = {

  search: async (params: BlacklistSearchRequest): Promise<BlacklistItem[]> => {
    try {
      const response = await frontClient.post<BlacklistSearchResponse>(API_ENDPOINTS.BLACKLIST_SEARCH, params);
      
      const data = response.data as any;
      
      if (data?.isSucceded && data?.value && Array.isArray(data.value)) {
        return data.value;
      }
      
      return [];
    } catch (error) {
      console.error('Search blacklist error:', error);
      return [];
    }
  },

  create: async (data: BlacklistCreateRequest): Promise<BlacklistItem> => {
    const response = await frontClient.post<any>(
      API_ENDPOINTS.BLACKLIST_CREATE,
      data
    );
    
    if (response.data?.isSucceded && response.data?.value) {
      return response.data.value;
    }
    
    throw new Error(response.data?.message || 'Create failed');
  },

  update: async (data: BlacklistUpdateRequest): Promise<BlacklistItem> => {
    const response = await frontClient.post<any>(
      API_ENDPOINTS.BLACKLIST_UPDATE,
      data
    );
    
    if (response.data?.isSucceded && response.data?.value) {
      return response.data.value;
    }
    
    throw new Error(response.data?.message || 'Update failed');
  },

  delete: async (params: BlacklistDeleteRequest): Promise<void> => {
    await frontClient.post(API_ENDPOINTS.BLACKLIST_DELETE, params);
  },
};
