"use client";

import { useMutation } from "@tanstack/react-query";
import { replay } from "@/services/replay.api";

export const useReplay = () => {
  return useMutation({
    mutationFn: ({ url, requestId }: { url: string; requestId: string }) =>
      replay(`${requestId}/replay`, url),
  });
};
