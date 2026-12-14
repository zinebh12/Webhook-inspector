import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import { getRequests, clearHooks } from "@/services/requests.api";

import { mockWebhookRequests } from "../fixtures/request.fixture";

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
