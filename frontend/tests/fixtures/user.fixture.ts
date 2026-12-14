import type { RegisterData, LoginData, AuthResponse } from "@/types/auth.types";

export const mockRegister: RegisterData = {
  email: "test@example.com",
  password: "Password123!",
};

export const mockLogin: LoginData = {
  email: "test@example.com",
  password: "Password123!",
};

export const mockAuthResponse: AuthResponse = {
  id: "user-1",
  email: "test@example.com",
};
