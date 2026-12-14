import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { usePostEndpoint } from "@/features/newEndpoint/hooks/use-newEndpoint.hook";
import { postEndpoint } from "@/services/endpoints.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { newEndpoint, Endpoint } from "@/types/endpoints.types";

jest.mock("@/services/endpoints.api", () => ({
  postEndpoint: jest.fn(),
}));

const mockEndpoint: Endpoint = {
  id: "endpoint-1",
  name: "GitHub Webhooks",
  slug: "github-webhooks",
  createdAt: new Date("2026-01-15T10:00:00Z"),
  isActive: true,
  userId: 1,
  requests: [],
};

const mockNewEndpoint: newEndpoint = {
  userId: 1,
  name: "GitHub Webhooks",
};

describe("post endpoint hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("successfully creates an endpoint", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    const cancelQueriesSpy = jest.spyOn(queryClient, "cancelQueries");
    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData<Endpoint[]>(["endpoints"], []);

    jest.mocked(postEndpoint).mockResolvedValue(mockEndpoint);

    const { result } = renderHook(() => usePostEndpoint(), {
      wrapper: Wrapper,
    });

    const response = await result.current.mutateAsync(mockNewEndpoint);

    expect(postEndpoint).toHaveBeenCalledWith("/", mockNewEndpoint);

    expect(response).toEqual(mockEndpoint);

    expect(cancelQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints"],
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints"],
    });
  });

  it("optimistically adds a temporary endpoint while the request is pending", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData<Endpoint[]>(["endpoints"], []);

    jest.mocked(postEndpoint).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => usePostEndpoint(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate(mockNewEndpoint);
    });

    await waitFor(() => {
      const endpoints = queryClient.getQueryData<Endpoint[]>(["endpoints"]);

      expect(endpoints).toEqual([
        expect.objectContaining({
          ...mockNewEndpoint,
          slug: "Creating...",
        }),
      ]);

      expect(endpoints?.[0].id).toMatch(/^temp-/);
    });

    expect(result.current.isPending).toBe(true);
  });

  it("throws an error if it fails to create an endpoint", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();
    const error = new Error("Failed to create endpoint");
    const cancelQueriesSpy = jest.spyOn(queryClient, "cancelQueries");
    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData<Endpoint[]>(["endpoints"], [mockEndpoint]);

    jest.mocked(postEndpoint).mockRejectedValue(error);

    const { result } = renderHook(() => usePostEndpoint(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync(mockNewEndpoint)).rejects.toThrow(
      error,
    );

    expect(postEndpoint).toHaveBeenCalledWith("/", mockNewEndpoint);

    expect(queryClient.getQueryData<Endpoint[]>(["endpoints"])).toEqual([
      mockEndpoint,
    ]);

    expect(cancelQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints"],
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoints"],
    });
  });
});
