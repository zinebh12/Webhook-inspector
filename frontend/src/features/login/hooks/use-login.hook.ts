"use client";

import { useMutation } from "@tanstack/react-query";
import { login } from "@/services/auth.api";
import type { LoginData, AuthResponse } from "@/types/auth.types";

export const useLogin = () => {
  return useMutation({
    mutationFn: (data: LoginData) => login<AuthResponse>("/login", data),
  });
};
