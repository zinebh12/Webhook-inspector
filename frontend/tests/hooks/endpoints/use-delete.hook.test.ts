import { describe, it, expect, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";
import { useDeleteEndpoint } from "@/features/deleteEndpoint/hooks/use-delete.hook";
import { deleteEndpoint } from "@/services/endpoints.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { Endpoint } from "@/types/endpoints.types";
import { useRouter } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockRefresh = jest.fn();

jest.mocked(useRouter).mockReturnValue({
  push: mockPush,
  replace: mockReplace,
  refresh: mockRefresh,
  back: jest.fn(),
  forward: jest.fn(),
  prefetch: jest.fn(),
  bfcacheId: "",
});

jest.mock("@/services/endpoints.api", () => ({
  deleteEndpoint: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("use delete endpoint", () => {
  it("successfully deletes an endpoint", async () => {
    const mockEndpoint: Endpoint = {
      id: "endpoint-1",
      name: "GitHub Webhooks",
      slug: "github-webhooks",
      createdAt: new Date("2026-01-15T10:00:00Z"),
      isActive: true,
      userId: 1,
      requests: [],
    };
    const { Wrapper, queryClient } = createQueryWrapper();
    queryClient.setQueryData<Endpoint[]>(["endpoints"], [mockEndpoint]);

    jest.mocked(deleteEndpoint).mockResolvedValue();

    const { result } = renderHook(() => useDeleteEndpoint(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync("endpoint-1");

    expect(deleteEndpoint).toHaveBeenCalledWith("/endpoint-1");
    expect(mockReplace).toHaveBeenCalledWith("/dashboard");
    expect(queryClient.getQueryData(["endpoints"])).toEqual([]);
  });
  it("redirects to the first remaining endpoint after deletion", async () => {
    const mockEndpoint: Endpoint = {
      id: "endpoint-1",
      name: "GitHub Webhooks",
      slug: "github-webhooks",
      createdAt: new Date("2026-01-15T10:00:00Z"),
      isActive: true,
      userId: 1,
      requests: [],
    };

    const mockClosestEndpoint: Endpoint = {
      id: "endpoint-2",
      name: "GitHub Webhooks",
      slug: "github-webhooks",
      createdAt: new Date("2026-01-15T10:00:00Z"),
      isActive: true,
      userId: 1,
      requests: [],
    };

    const { Wrapper, queryClient } = createQueryWrapper();
    queryClient.setQueryData<Endpoint[]>(
      ["endpoints"],
      [mockEndpoint, mockClosestEndpoint],
    );

    jest.mocked(deleteEndpoint).mockResolvedValue();

    const { result } = renderHook(() => useDeleteEndpoint(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync("endpoint-1");

    expect(deleteEndpoint).toHaveBeenCalledWith("/endpoint-1");
    expect(mockReplace).toHaveBeenCalledWith("/dashboard?endpoint=endpoint-2");
    expect(queryClient.getQueryData(["endpoints"])).toEqual([
      mockClosestEndpoint,
    ]);
  });
  it("throws an error if it fails to delete an endpoint", async () => {
    const error = new Error("Failed to delete endpoint");
    const mockEndpoint: Endpoint = {
      id: "endpoint-1",
      name: "GitHub Webhooks",
      slug: "github-webhooks",
      createdAt: new Date("2026-01-15T10:00:00Z"),
      isActive: true,
      userId: 1,
      requests: [],
    };
    const { Wrapper, queryClient } = createQueryWrapper();
    queryClient.setQueryData<Endpoint[]>(["endpoints"], [mockEndpoint]);

    jest.mocked(deleteEndpoint).mockRejectedValue(error);

    const { result } = renderHook(() => useDeleteEndpoint(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync("endpoint-1")).rejects.toThrow(
      error,
    );

    expect(deleteEndpoint).toHaveBeenCalledWith("/endpoint-1");
    expect(mockReplace).not.toHaveBeenCalled();
    expect(queryClient.getQueryData(["endpoints"])).toEqual([mockEndpoint]);
  });
});
