import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { useNewRequestSocket } from "@/features/requests/hooks/new-request-socket.hook";
import { socket } from "@/lib/socket";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { WebhookRequest, WebhookRequests } from "@/types/requests.types";

jest.mock("@/lib/socket", () => ({
  socket: {
    connect: jest.fn(),
    disconnect: jest.fn(),
    emit: jest.fn(),
    on: jest.fn(),
    off: jest.fn(),
  },
}));

const mockRequest: WebhookRequest = {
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
};

const mockRequests: WebhookRequests = {
  data: [],
  fullUrl: "http://localhost:3001/endpoint-1/requests",
  total: 0,
  limit: 10,
  page: 1,
  totalPages: 0,
};

describe("new request socket", () => {
  const mockHandlers: Record<string, (data?: unknown) => void> = {};

  beforeEach(() => {
    jest.clearAllMocks();

    Object.keys(mockHandlers).forEach((key) => {
      delete mockHandlers[key];
    });

    jest.mocked(socket.on).mockImplementation((event, handler) => {
      mockHandlers[event] = handler as (data?: unknown) => void;
      return socket;
    });
  });

  it("does not connect if endpoint ID is null", async () => {
    const { Wrapper } = createQueryWrapper();

    renderHook(() => useNewRequestSocket(undefined), {
      wrapper: Wrapper,
    });

    expect(socket.connect).not.toHaveBeenCalled();
    expect(socket.on).not.toHaveBeenCalled();
  });

  it("connects and registers socket listeners", async () => {
    const { Wrapper } = createQueryWrapper();

    renderHook(() => useNewRequestSocket("endpoint-1"), {
      wrapper: Wrapper,
    });

    expect(socket.connect).toHaveBeenCalledTimes(1);
    expect(socket.on).toHaveBeenCalledWith("connect", expect.any(Function));
    expect(socket.on).toHaveBeenCalledWith("newRequest", expect.any(Function));
  });

  it("subscribes to an endpoint when connected", async () => {
    const { Wrapper } = createQueryWrapper();

    renderHook(() => useNewRequestSocket("endpoint-1"), {
      wrapper: Wrapper,
    });

    act(() => {
      mockHandlers.connect();
    });

    expect(socket.emit).toHaveBeenCalledWith("subscribe", "endpoint-1");
  });

  it("adds a new request to the first page", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData<WebhookRequests>(
      ["endpoints", "endpoint-1", "requests", undefined, 1],
      mockRequests,
    );

    renderHook(() => useNewRequestSocket("endpoint-1"), {
      wrapper: Wrapper,
    });

    act(() => {
      mockHandlers.newRequest(mockRequest);
    });

    const updatedRequests = queryClient.getQueryData<WebhookRequests>([
      "endpoints",
      "endpoint-1",
      "requests",
      undefined,
      1,
    ]);

    expect(updatedRequests?.data).toEqual([mockRequest]);
    expect(updatedRequests?.total).toBe(1);
    expect(updatedRequests?.totalPages).toBe(1);
  });
});
