import { describe, it, expect, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";
import { useReplay } from "@/features/replay/hooks/use-replay.hook";
import { replay } from "@/services/replay.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { WebhookRequest } from "@/types/requests.types";

jest.mock("@/services/replay.api", () => ({
  replay: jest.fn(),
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

describe("replay hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("successfully replays a request", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(replay).mockResolvedValue(mockRequest);

    const { result } = renderHook(() => useReplay(), {
      wrapper: Wrapper,
    });

    const response = await result.current.mutateAsync({
      url: "http://localhost:3001/slug-1",
      requestId: "request-1",
    });

    expect(replay).toHaveBeenCalledWith(
      "request-1/replay",
      "http://localhost:3001/slug-1",
    );

    expect(response).toEqual(mockRequest);
  });

  it("throws an error if replaying a request fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to replay request");

    jest.mocked(replay).mockRejectedValue(error);

    const { result } = renderHook(() => useReplay(), {
      wrapper: Wrapper,
    });

    await expect(
      result.current.mutateAsync({
        url: "http://localhost:3001/slug-1",
        requestId: "request-1",
      }),
    ).rejects.toThrow(error);

    expect(replay).toHaveBeenCalledWith(
      "request-1/replay",
      "http://localhost:3001/slug-1",
    );
  });
});
