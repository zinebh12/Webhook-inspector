import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import { getRequests, clearHooks } from "@/services/requests.api";

import type { WebhookRequests } from "@/types/requests.types";

describe("requests", () => {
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

  describe("get requests", () => {
    it("successfully returns requests", async () => {
      const mockWebhookRequests: WebhookRequests = {
        data: [
          {
            id: "request-1",
            endpointId: "endpoint-1",
            body: {
              message: "GitHub push event received",
            },
            headers: {
              "cache-control": "no-cache",
              "postman-token": "token-123",
              "content-type": "application/json",
              "content-length": "45",
              host: "localhost:3001",
              "user-agent": "PostmanRuntime/7.43.0",
              accept: "*/*",
              "accept-encoding": "gzip, deflate, br",
              connection: "keep-alive",
            },
            ip: "192.168.1.10",
            method: "POST",
            query: {},
            receivedAt: "2026-02-01T10:30:00.000Z",
            statusCode: 200,
          },
          {
            id: "request-2",
            endpointId: "endpoint-1",
            body: {
              message: "Stripe payment succeeded",
            },
            headers: {
              "cache-control": "no-cache",
              "postman-token": "token-456",
              "content-type": "application/json",
              "content-length": "52",
              host: "localhost:3001",
              "user-agent": "PostmanRuntime/7.43.0",
              accept: "*/*",
              "accept-encoding": "gzip, deflate, br",
              connection: "keep-alive",
            },
            ip: "192.168.1.15",
            method: "POST",
            query: {
              source: "stripe",
            },
            receivedAt: "2026-02-01T11:15:00.000Z",
            statusCode: 200,
          },
          {
            id: "request-3",
            endpointId: "endpoint-2",
            body: {
              message: "Test webhook request failed",
            },
            headers: {
              "cache-control": "no-cache",
              "postman-token": "token-789",
              "content-type": "application/json",
              "content-length": "38",
              host: "localhost:3001",
              "user-agent": "PostmanRuntime/7.43.0",
              accept: "*/*",
              "accept-encoding": "gzip, deflate, br",
              connection: "keep-alive",
            },
            ip: "192.168.1.20",
            method: "PUT",
            query: {
              test: "true",
              source: "postman",
            },
            receivedAt: "2026-02-01T12:00:00.000Z",
            statusCode: 400,
          },
        ],
        fullUrl:
          "http://localhost:3001/api/webhook/requests?endpointId=endpoint-1",
        total: 3,
        limit: 10,
        page: 1,
        totalPages: 1,
      };
      fetchMock.mockResolvedValue(mockResponse(mockWebhookRequests));
      const result = await getRequests("/endpoint-1/requests");

      expect(result).toEqual(mockWebhookRequests);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1/requests",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("returns an empty array if not requests are found", async () => {
      const mockWebhookRequests: WebhookRequests = {
        data: [],
        fullUrl:
          "http://localhost:3001/api/webhook/requests?endpointId=endpoint-1",
        total: 3,
        limit: 10,
        page: 1,
        totalPages: 1,
      };
      fetchMock.mockResolvedValue(mockResponse(mockWebhookRequests));
      const result = await getRequests("/endpoint-1/requests");

      expect(result).toEqual(mockWebhookRequests);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1/requests",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error if it fails to return requests", async () => {
      fetchMock.mockResolvedValue(
        mockResponse({ message: "Failed to fetch requests" }, false),
      );

      await expect(getRequests("/endpoint-1/requests")).rejects.toThrow(
        "Failed to fetch requests",
      );

      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1/requests",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
  describe("clear requests", () => {
    it("successfully clears requests", async () => {
      fetchMock.mockResolvedValue(mockResponse(null, true));

      await expect(clearHooks("/endpoint-1/requests")).resolves.toBeUndefined();

      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1/requests",
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
    it("throws an error if it fails to clear requests", async () => {
      fetchMock.mockResolvedValue(mockResponse(null, false));

      await expect(clearHooks("/endpoint-1/requests")).rejects.toThrow(
        "Failed to clear requests",
      );

      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/webhook/endpoints/endpoint-1/requests",
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });
});
