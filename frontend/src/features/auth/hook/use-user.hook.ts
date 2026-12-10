import { useQuery } from "@tanstack/react-query";
import { user } from "@/services/auth.api";
import type { User } from "@/types/auth.types";

export const useUser = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: () => user<User>("/user"),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
