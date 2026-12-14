import type {
  Endpoints,
  EndpointResponse,
  newEndpoint,
  toggleIsActive,
} from "@/types/endpoints.types";

import { createMockEndpoint } from "../factories/endpoint.factory";

export const mockEndpoint = createMockEndpoint();

export const mockSecondEndpoint = createMockEndpoint({
  id: "endpoint-2",
  name: "Stripe Webhooks",
  slug: "stripe-webhooks",
  createdAt: new Date("2026-01-20T14:30:00Z"),
  isActive: false,
});

export const mockThirdEndpoint = createMockEndpoint({
  id: "endpoint-3",
  name: "Test Endpoint",
  slug: "test-endpoint",
  createdAt: new Date("2026-02-01T09:15:00Z"),
  userId: undefined,
});

export const mockEndpoints: Endpoints = {
  endpoints: [mockEndpoint, mockSecondEndpoint, mockThirdEndpoint],
};

export const mockNewEndpoint: newEndpoint = {
  name: "GitHub Webhooks",
  userId: 1,
};

export const mockEndpointResponse: EndpointResponse = {
  endpoint: mockEndpoint,
  fullUrl: "http://localhost:3001/hook/github-webhooks",
};

export const mockClosestEndpoint = createMockEndpoint({
  id: "endpoint-2",
});

export const previousEndpoint: toggleIsActive = {
  id: "endpoint-1",
  isActive: false,
};

export const updatedEndpoint: toggleIsActive = {
  id: "endpoint-1",
  isActive: true,
};
