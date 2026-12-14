import type { WebhookRequests } from "@/types/requests.types";

export const getVisiblePages = (
  requests: WebhookRequests | undefined,
  currentPage: number,
) => {
  const total = requests?.totalPages ?? 0;

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }

  if (currentPage >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    total,
  ];
};
