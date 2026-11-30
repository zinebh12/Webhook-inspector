"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEndpoint } from "@/services/endpoints.api";
import { Endpoint } from "@/types/endpoints.types";

export const useDeleteEndpoint = () => {
  const queryCLient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteEndpoint(`/${id}`),

    onMutate: async (id) => {
      await queryCLient.cancelQueries({
        queryKey: ["endpoints"],
      });

      const prevEndpoints = queryCLient.getQueryData<Endpoint[]>(["endpoints"]);

      queryCLient.setQueryData<Endpoint[]>(["endpoints"], (old = []) =>
        old.filter((endpoint) => endpoint.id !== id),
      );

      return { prevEndpoints };
    },
  });
};
