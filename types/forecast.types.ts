export interface ForecastRequest {
  db_Id: number;
  xRez_Sirket: number;
  xBas_Tar: string;
  xBit_Tar: string;
  xtip: number;
  kon1: string;
  kon2: string;
  xchkFis_Fazla_otel_10: number;
  bas_Yil: number;
  bit_Yil: number;
  fisrci_Kapalioda_10: number;
  xRez_C_W: string;
  xSistem_Tarihi: string;
  xAlis_Tarihi: string;
  sistem_Bas1: string;
  sistem_Bit1: string;
  pmdahil_10: number;
  tip_1: string;
  xFis_Bela_tutar_10: number;
  trace_Dus_10: number;
  cev_01: string | null;
}

export interface ForecastDataItem {
  tarih: string;
  gun: string;
  toplam: number;
  dolu: number;
  bos: number;
  rez: number;
  doluluk: number;
  gelir: number;
  ort: number;
  oran: number;
  durum: string;
  [key: string]: string | number; 
}

export interface ForecastResponse {
  data: ForecastDataItem[];
  success: boolean;
  message?: string;
  summary?: {
    totalRooms: number;
    totalBooked: number;
    totalRevenue: number;
    avgOccupancy: number;
  };
}

export interface ForecastFilters {
  baslamaTarihi: string;
  bitisTarihi: string;
  sirket: number;
  tip: number;
}

export interface ChartData {
  date: string;
  available: number;
  booked: number;
  revenue: number;
  occupancy: number;
}
