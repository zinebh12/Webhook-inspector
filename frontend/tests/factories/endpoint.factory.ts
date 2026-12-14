import type { Endpoint } from "@/types/endpoints.types";

export const createMockEndpoint = (
  overrides: Partial<Endpoint> = {},
): Endpoint => ({
  id: "endpoint-1",
  name: "GitHub Webhooks",
  slug: "github-webhooks",
  createdAt: new Date("2026-01-15T10:00:00Z"),
  isActive: true,
  userId: 1,
  requests: [],
  ...overrides,
});
