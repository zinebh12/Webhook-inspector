"use client";

import { useMutation } from "@tanstack/react-query";
import { register } from "@/services/auth.api";
import type { RegisterData, AuthResponse } from "@/types/auth.types";

export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterData) =>
      register<AuthResponse>("/register", data),
  });
};
