import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import {
  getEndpoints,
  getSingleEndpoint,
  postEndpoint,
  patchActiveEndpoint,
  deleteEndpoint,
} from "@/services/endpoints.api";

import type {
  Endpoint,
  Endpoints,
  EndpointResponse,
  newEndpoint,
} from "@/types/endpoints.types";

describe("endpoints", () => {
  let fetchMock: jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    fetchMock = jest.fn<typeof fetch>();

    globalThis.fetch = fetchMock;
  });

  afterEach(() => {
    fetchMock.mockReset();
  });

  const mockResponse = (data: unknown, ok: boolean = true): Response => {
    return {
      ok,
      json: jest.fn<() => Promise<unknown>>().mockResolvedValue(data),
    } as unknown as Response;
  };

  describe("get endpoints", () => {
    it("successfully returns endpoints", async () => {
      const mockEndpoints: Endpoints = {
        endpoints: [
          {
            id: "endpoint-1",
            name: "GitHub Webhooks",
            slug: "github-webhooks",
            createdAt: new Date("2026-01-15T10:00:00Z"),
            isActive: true,
            userId: 1,
            requests: [],
          },
          {
            id: "endpoint-2",
            name: "Stripe Webhooks",
            slug: "stripe-webhooks",
            createdAt: new Date("2026-01-20T14:30:00Z"),
            isActive: false,
            userId: 1,
            requests: [],
          },
          {
            id: "endpoint-3",
            name: "Test Endpoint",
            slug: "test-endpoint",
            createdAt: new Date("2026-02-01T09:15:00Z"),
            isActive: true,
            userId: undefined,
            requests: [],
          },
        ],
      };

      fetchMock.mockResolvedValue(mockResponse(mockEndpoints));
      const result = await getEndpoints("/");

      expect(result).toEqual(mockEndpoints);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints?/",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("returns an empty array when no endpoints are found", async () => {
      fetchMock.mockResolvedValue(mockResponse({ endpoints: [] }));
      const result = await getEndpoints("/");

      expect(result).toEqual({ endpoints: [] });
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints?/",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when it fails to fetch endpoints", async () => {
      fetchMock.mockResolvedValue(
        mockResponse({ message: "Failed to fetch endpoints" }, false),
      );

      await expect(getEndpoints("/")).rejects.toThrow(
        "Failed to fetch endpoints",
      );
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints?/",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when the network request fails", async () => {
      fetchMock.mockRejectedValue(new Error("Network error"));

      await expect(getEndpoints("/")).rejects.toThrow("Network error");
    });
  });
  describe("get a single endpoint", () => {
    it("successfully returns endpoints", async () => {
      const mockEndpoint: EndpointResponse = {
        endpoint: {
          id: "endpoint-1",
          name: "GitHub Webhooks",
          slug: "github-webhooks",
          createdAt: new Date("2026-01-15T10:00:00Z"),
          isActive: true,
          userId: 1,
          requests: [],
        },
        fullUrl: "http://localhost:3001/hook/github-webhooks",
      };

      fetchMock.mockResolvedValue(mockResponse(mockEndpoint));
      const result = await getSingleEndpoint("/endpoint-1");

      expect(result).toEqual(mockEndpoint);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("returns an empty array when no endpoint is found", async () => {
      fetchMock.mockResolvedValue(mockResponse([]));
      const result = await getSingleEndpoint("/no-id");

      expect(result).toEqual([]);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/no-id",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when it fails to fetch the endpoint", async () => {
      fetchMock.mockResolvedValue(
        mockResponse({ message: "Failed to get endpoint" }, false),
      );

      await expect(getSingleEndpoint("/endpoint-1")).rejects.toThrow(
        "Failed to get endpoint",
      );
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
  describe("post endpoint", () => {
    it("successfully creates new endpoint", async () => {
      const mockNewEndpoint: newEndpoint = {
        name: "GitHub Webhooks",
        userId: 1,
      };

      const mockNewEndpointResponse: EndpointResponse = {
        endpoint: {
          id: "endpoint-1",
          name: "GitHub Webhooks",
          slug: "github-webhooks",
          createdAt: new Date("2026-01-15T10:00:00Z"),
          isActive: true,
          userId: 1,
          requests: [],
        },
        fullUrl: "http://localhost:3001/hook/github-webhooks",
      };

      fetchMock.mockResolvedValue(mockResponse(mockNewEndpointResponse));
      const result = await postEndpoint("/", mockNewEndpoint);

      expect(result).toEqual(mockNewEndpointResponse);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints?/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(mockNewEndpoint),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when it fails to fetch the endpoint", async () => {
      const mockNewEndpoint: newEndpoint = {
        name: "GitHub Webhooks",
        userId: 1,
      };

      fetchMock.mockResolvedValue(
        mockResponse({ message: "Failed to add endpoint" }, false),
      );

      await expect(postEndpoint("/", mockNewEndpoint)).rejects.toThrow(
        "Failed to add endpoint",
      );
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints?/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(mockNewEndpoint),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
  describe("toggle endpoint activity", () => {
    it("successfully toggles endpoint activity", async () => {
      const isActive = true;
      fetchMock.mockResolvedValue(mockResponse(isActive));
      const result = await patchActiveEndpoint("/endpoint-1", isActive);

      expect(result).toEqual(isActive);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(isActive),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when it fails to patch the endpoint activity", async () => {
      const isActive = true;

      fetchMock.mockResolvedValue(
        mockResponse({ message: "Failed to toggle endpoint" }, false),
      );

      await expect(
        patchActiveEndpoint("/endpoint-1", isActive),
      ).rejects.toThrow("Failed to toggle endpoint");
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(isActive),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
  describe("delete endpoint", () => {
    it("successfully deletes an endpoint", async () => {
      fetchMock.mockResolvedValue(mockResponse(null, true));

      await expect(deleteEndpoint("/endpoint-1")).resolves.toBeUndefined();
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error when deleting an endpoint fails", async () => {
      fetchMock.mockResolvedValue(mockResponse(null, false));

      await expect(deleteEndpoint("/endpoint-1")).rejects.toThrow(
        "Failed to delete endpoint",
      );
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1",
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
});
