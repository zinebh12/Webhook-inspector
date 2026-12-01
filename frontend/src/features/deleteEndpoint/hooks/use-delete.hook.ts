"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEndpoint } from "@/services/endpoints.api";
import { Endpoint } from "@/types/endpoints.types";

import { useRouter } from "next/navigation";

export const useDeleteEndpoint = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (id: string) => deleteEndpoint(`/${id}`),

    onMutate: async (id) => {
      await queryClient.cancelQueries({
        queryKey: ["endpoints"],
      });

      const prevEndpoints = queryClient.getQueryData<Endpoint[]>(["endpoints"]);

      queryClient.setQueryData<Endpoint[]>(["endpoints"], (old = []) =>
        old.filter((endpoint) => endpoint.id !== id),
      );

      return { prevEndpoints };
    },

    onSuccess: () => {
      const remainingEndpoints =
        queryClient.getQueryData<Endpoint[]>(["endpoints"]) ?? [];

      if (remainingEndpoints.length === 0) {
        router.replace("/dashboard");
      } else {
        router.replace(`/dashboard?endpoint=${remainingEndpoints[0].id}`);
      }
    },

    onError: (_, __, context) => {
      if (context?.prevEndpoints) {
        queryClient.setQueryData(["endpoints"], context.prevEndpoints);
      }
    },
  });
};
