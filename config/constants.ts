export const API_ENDPOINTS = {
  LOGIN: '/security/createToken',

  BLACKLIST_SEARCH: '/Kara/Getir_Kod',
  BLACKLIST_CREATE: '/Kara/Ekle',
  BLACKLIST_UPDATE: '/Kara/Ekle',
  BLACKLIST_DELETE: '/Kara/Sil',
  
  FORECAST: '/Procedure/StpRmforKlasik_2',
} as const;

export const DB_ID = {
  DEFAULT: 9,
} as const;

export const QUERY_KEYS = {
  AUTH: 'auth',
  BLACKLIST: 'blacklist',
  FORECAST: 'forecast',
} as const;
