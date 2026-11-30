"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { clearHooks } from "@/services/requests.api";
import { WebhookRequest } from "@/types/requests.types";

export const useClearHooks = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => clearHooks(`/${id}/requests`),

    onMutate: async (id) => {
      const queryKey = ["endpoints", id, "requests"];
      await queryClient.cancelQueries({
        queryKey,
      });

      const prevRequests = queryClient.getQueriesData<WebhookRequest>({
        queryKey,
      });

      queryClient.setQueryData<WebhookRequest>(queryKey, (old) => {
        if (!old) return old;
        return {
          ...old,
          data: [],
        };
      });

      return { prevRequests };
    },

    onError: (_error, id, context) => {
      context?.prevRequests?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },

    onSettled: (_data, _error, id) => {
      queryClient.invalidateQueries({
        queryKey: ["endpoints", id, "requests"],
      });
    },
  });
};
