import { describe, it, expect, jest } from "@jest/globals";
import { getVisiblePages } from "@/utils/getVisiblePages";
import type { WebhookRequests } from "@/types/requests.types";

describe("get visible pages", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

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
    fullUrl: "http://localhost:3001/api/webhook/requests?endpointId=endpoint-1",
    total: 3,
    limit: 10,
    page: 1,
    totalPages: 1,
  };

  it("returns empty array if not pages", () => {
    expect(getVisiblePages(undefined, 1)).toEqual([]);
  });

  it("returns all pages when total is less than 7", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 5 }, 1),
    ).toEqual([1, 2, 3, 4, 5]);
  });

  it("returns all pages when total equals 7", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 7 }, 1),
    ).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("returns the first pages when current page is near the beginning", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 10 }, 2),
    ).toEqual([1, 2, 3, 4, 5, "...", 10]);
  });

  it("returns the last pages when current page is near the end", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 10 }, 9),
    ).toEqual([1, "...", 6, 7, 8, 9, 10]);
  });

  it("returns some last and first pages when current page is in the middle", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 10 }, 6),
    ).toEqual([1, "...", 5, 6, 7, "...", 10]);
  });

  it("returns an empty array when no pages are found", () => {
    expect(
      getVisiblePages({ ...mockWebhookRequests, totalPages: 0 }, 1),
    ).toEqual([]);
  });
});
