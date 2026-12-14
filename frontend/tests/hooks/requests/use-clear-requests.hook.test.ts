import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useClearHooks } from "@/features/clearRequests/hooks/use-clear-requests.hook";
import { clearHooks } from "@/services/requests.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { mockWebhookRequests } from "../../fixtures/request.fixture";

jest.mock("@/services/requests.api", () => ({
  clearHooks: jest.fn(),
}));

describe("use clear hooks", () => {
  it("successfully clears hooks", async () => {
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
