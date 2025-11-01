export interface LoginRequest {
  userName: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  kullanici: {
    id: number;
    userName: string;
    adi: string;
    soyadi: string;
  };
}

export interface User {
  id: number;
  userName: string;
  adi: string;
  soyadi: string;
  token: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
