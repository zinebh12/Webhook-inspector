export interface User {
  id: number;
  name: string;
  email: string;
}

export interface RegisterData {
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export type AuthResponse = {
  id: string;
  email: string;
};

export interface SetErrors {
  name?: string;
  email?: string;
  password?: string;
  general?: string;
}

export type RegisterError = Error & {
  details?: {
    email?: string;
    password?: string;
  };
};
