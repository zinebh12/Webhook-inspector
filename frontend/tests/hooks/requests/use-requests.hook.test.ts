import { describe, it, expect, jest } from "@jest/globals";
import { renderHook, waitFor } from "@testing-library/react";
import { useRequests } from "@/features/requests/hooks/use-requests.hook";
import { getRequests } from "@/services/requests.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { mockWebhookRequests } from "../../fixtures/request.fixture";

jest.mock("@/services/requests.api", () => ({
  getRequests: jest.fn(),
}));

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
