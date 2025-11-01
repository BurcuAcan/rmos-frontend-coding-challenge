export interface BlacklistItem {
  Id: number;
  Adi: string;
  Soy: string;
  Tcno: string | null;
  Kimlik_no: string | null;
  Dogum_tarihi: string | null;
  Sistem_tarihi: string | null;
  Aciklama: string;
  Sistem_grubu: string | null;
  'ULke Adı': string | null; 
  Ulke_xml: string | null;
  'Xml Kodu': string | null;
  Kulanici: string;
  Acenta: string | null;
  Otel_kodu: string | null;
}

export interface BlacklistCreateRequest {
  db_Id: number;
  Id: number; 
  Adi: string;
  Soy: string;
  Tcno?: string;  
  Kimlik_no?: string;  
  Dogum_tarihi?: string;  
  Aciklama?: string;
  Sistem_grubu?: string; 
  'ULke Adı'?: string; 
}

export interface BlacklistUpdateRequest extends BlacklistCreateRequest {
  Id: number; 
}

export interface BlacklistDeleteRequest {
  db_Id: number;
  Id: number;
}

export interface BlacklistSearchRequest {
  db_Id: number;
  Adi: string;
  Tip: number;
}

export interface BlacklistSearchResponse {
  data: BlacklistItem[];
  success: boolean;
  message?: string;
}
