"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patchActiveEndpoint } from "@/services/endpoints.api";
import { EndpointResponse } from "@/types/endpoints.types";
import type { toggleIsActive } from "@/types/endpoints.types";

export const usePatchEndpoint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: toggleIsActive) =>
      patchActiveEndpoint(`/${id}`, { isActive }),

    onMutate: async ({ id, isActive }: toggleIsActive) => {
      await queryClient.cancelQueries({
        queryKey: ["endpoint", id],
      });

      const prevEndpoint = queryClient.getQueryData<EndpointResponse>([
        "endpoint",
        id,
      ]);

      queryClient.setQueryData<EndpointResponse>(["endpoint", id], (old) =>
        old ? { ...old, isActive } : old,
      );

      return { prevEndpoint };
    },

    onError: (_error, variables, context) => {
      if (context?.prevEndpoint) {
        queryClient.setQueryData(
          ["endpoint", variables.id],
          context.prevEndpoint,
        );
      }
    },

    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["endpoint", variables.id],
      });
    },
  });
};
