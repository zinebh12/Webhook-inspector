import { describe, it, expect, jest } from "@jest/globals";
import { renderHook, waitFor } from "@testing-library/react";
import { useRequests } from "@/features/requests/hooks/use-requests.hook";
import { getRequests } from "@/services/requests.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { WebhookRequests } from "@/types/requests.types";

jest.mock("@/services/requests.api", () => ({
  getRequests: jest.fn(),
}));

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

describe("use requests hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("succesfully gets requests", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(
      ["endpoints", "endpoint-1", "requests", undefined, 1],
      mockWebhookRequests,
    );

    jest.mocked(getRequests).mockResolvedValue(mockWebhookRequests);

    const { result } = renderHook(
      () => useRequests("endpoint-1", undefined, 1),
      {
        wrapper: Wrapper,
      },
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockWebhookRequests);
    expect(getRequests).toHaveBeenCalledWith(
      "/endpoint-1/requests?page=1&limit=10",
    );
  });

  it("succesfully gets searched request", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(getRequests).mockResolvedValue(mockWebhookRequests);

    const { result } = renderHook(
      () => useRequests("endpoint-1", "search-term", 1),
      {
        wrapper: Wrapper,
      },
    );

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockWebhookRequests);
    expect(getRequests).toHaveBeenCalledWith(
      "/endpoint-1/requests?search=search-term&page=1&limit=10",
    );
  });

  it("throws an error if it fails to get requests", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    const error = new Error("Failed to fetch requests");

    queryClient.setQueryData(
      ["endpoints", "endpoint-1", "requests", undefined, 1],
      mockWebhookRequests,
    );

    jest.mocked(getRequests).mockRejectedValue(error);

    const { result } = renderHook(
      () => useRequests("endpoint-1", undefined, 1),
      {
        wrapper: Wrapper,
      },
    );

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    expect(result.current.error).toEqual(error);
    expect(result.current.data).toBeUndefined();
  });
});
