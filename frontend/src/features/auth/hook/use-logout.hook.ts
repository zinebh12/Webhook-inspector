"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { logout } from "@/services/auth.api";

export const useLogout = () => {
  const router = useRouter();

  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => logout("/logout"),
    onSuccess: async () => {
      queryClient.clear();

      router.replace("/");
      router.refresh();
    },
  });
};
