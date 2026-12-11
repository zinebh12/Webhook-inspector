import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useClearHooks } from "@/features/clearRequests/hooks/use-clear-requests.hook";
import { clearHooks } from "@/services/requests.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { WebhookRequests } from "@/types/requests.types";

jest.mock("@/services/requests.api", () => ({
  clearHooks: jest.fn(),
}));

describe("use clear hooks", () => {
  it("successfully clears hooks", async () => {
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

    const { Wrapper, queryClient } = createQueryWrapper();
    const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData(
      ["endpoints", "endpoint-1", "requests"],
      mockWebhookRequests,
    );

    jest.mocked(clearHooks).mockResolvedValue();

    const { result } = renderHook(() => useClearHooks(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync("endpoint-1");

    expect(clearHooks).toHaveBeenCalledWith("/endpoint-1/requests");
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints", "endpoint-1", "requests"],
    });
    expect(
      queryClient.getQueryData(["endpoints", "endpoint-1", "requests"]),
    ).toEqual({ ...mockWebhookRequests, data: [] });
  });
  it("clears cache before server response", async () => {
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

    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(
      ["endpoints", "endpoint-1", "requests"],
      mockWebhookRequests,
    );

    jest.mocked(clearHooks).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useClearHooks(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate("endpoint-1");
    });

    await waitFor(() => {
      expect(
        queryClient.getQueryData(["endpoints", "endpoint-1", "requests"]),
      ).toEqual({
        ...mockWebhookRequests,
        data: [],
      });
    });

    expect(result.current.isPending).toBe(true);
    expect(clearHooks).toHaveBeenCalledWith("/endpoint-1/requests");
  });
  it("verifies that the previous cached requests are restored if the server rejects the request", async () => {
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

    const error = new Error("Failed to clear requests");

    const { Wrapper, queryClient } = createQueryWrapper();
    const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData(
      ["endpoints", "endpoint-1", "requests"],
      mockWebhookRequests,
    );

    jest.mocked(clearHooks).mockRejectedValue(error);

    const { result } = renderHook(() => useClearHooks(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync("endpoint-1")).rejects.toThrow(
      error,
    );
    expect(clearHooks).toHaveBeenCalledWith("/endpoint-1/requests");
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints", "endpoint-1", "requests"],
    });
    expect(
      queryClient.getQueryData(["endpoints", "endpoint-1", "requests"]),
    ).toEqual(mockWebhookRequests);
  });
  it("handles an empty cache", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    const queryKey = ["endpoints", "endpoint-1", "requests"];

    const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");

    expect(queryClient.getQueryData(queryKey)).toBeUndefined();

    jest.mocked(clearHooks).mockResolvedValue();

    const { result } = renderHook(() => useClearHooks(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync("endpoint-1");

    expect(clearHooks).toHaveBeenCalledWith("/endpoint-1/requests");

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey,
    });

    expect(queryClient.getQueryData(queryKey)).toBeUndefined();
  });
});
