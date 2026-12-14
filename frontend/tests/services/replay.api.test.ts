import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import { replay } from "@/services/replay.api";
import { mockRequest } from "../fixtures/request.fixture";

describe("replay", () => {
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

  it("replays requests", async () => {
    fetchMock.mockResolvedValue(mockResponse(mockRequest));

    const result = await replay(
      "request-1/replay",
      "http://localhost:3001/hook/random-slug",
    );

    expect(result).toEqual(mockRequest);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3001/webhook/request-1/replay",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ url: "http://localhost:3001/hook/random-slug" }),
      },
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("throws an error if it fails to replay a request", async () => {
    fetchMock.mockResolvedValue(
      mockResponse({ message: "Failed to replay request" }, false),
    );

    await expect(
      replay("request-1/replay", "http://localhost:3001/hook/random-slug"),
    ).rejects.toThrow("Failed to replay request");

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3001/webhook/request-1/replay",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ url: "http://localhost:3001/hook/random-slug" }),
      },
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
