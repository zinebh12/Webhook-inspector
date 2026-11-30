"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postEndpoint } from "@/services/endpoints.api";
import type { newEndpoint, Endpoint } from "@/types/endpoints.types";

export const usePostEndpoint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: newEndpoint) => postEndpoint<Endpoint>("/", data),

    onMutate: async (newEndpoint) => {
      await queryClient.cancelQueries({
        queryKey: ["endpoints"],
      });

      const previousEndpoints = queryClient.getQueryData<Endpoint[]>([
        "endpoints",
      ]);

      queryClient.setQueryData<Endpoint[]>(["endpoints"], (old = []) => [
        ...old,
        {
          ...newEndpoint,
          id: `temp-${Date.now()}`,
          slug: "Creating...",
        } as Endpoint,
      ]);

      return { previousEndpoints };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousEndpoints) {
        queryClient.setQueryData(["endpoints"], context.previousEndpoints);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["endpoints"],
      });
    },
  });
};
