import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useLogout } from "@/features/auth/hook/use-logout.hook";
import { logout } from "@/services/auth.api";
import type { User } from "@/types/auth.types";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { Endpoints } from "@/types/endpoints.types";

jest.mock("@/services/auth.api", () => ({
  logout: jest.fn(),
}));

const mockUser: User = {
  id: 1,
  email: "test@example.com",
  name: "Test User",
};

describe("logout", () => {
  it("successfully logs the user out", async () => {
    const mockEndpoints: Endpoints = {
      endpoints: [
        {
          id: "endpoint-1",
          name: "GitHub Webhooks",
          slug: "github-webhooks",
          createdAt: new Date("2026-01-15T10:00:00Z"),
          isActive: true,
          userId: 1,
          requests: [],
        },
        {
          id: "endpoint-2",
          name: "Stripe Webhooks",
          slug: "stripe-webhooks",
          createdAt: new Date("2026-01-20T14:30:00Z"),
          isActive: false,
          userId: 1,
          requests: [],
        },
        {
          id: "endpoint-3",
          name: "Test Endpoint",
          slug: "test-endpoint",
          createdAt: new Date("2026-02-01T09:15:00Z"),
          isActive: true,
          userId: undefined,
          requests: [],
        },
      ],
    };

    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(["user"], mockUser);
    queryClient.setQueryData(["endpoints"], mockEndpoints);

    jest.mocked(logout).mockResolvedValue({ message: "Logged out" });

    const { result } = renderHook(() => useLogout(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync();

    expect(logout).toHaveBeenCalledWith("/logout");
    expect(queryClient.getQueryData(["user"])).toBeUndefined();
    expect(queryClient.getQueryData(["endpoints"])).toBeUndefined();
  });

  it("does not remove cached queries when logout fails", async () => {
    const mockEndpoints: Endpoints = {
      endpoints: [
        {
          id: "endpoint-1",
          name: "GitHub Webhooks",
          slug: "github-webhooks",
          createdAt: new Date("2026-01-15T10:00:00Z"),
          isActive: true,
          userId: 1,
          requests: [],
        },
        {
          id: "endpoint-2",
          name: "Stripe Webhooks",
          slug: "stripe-webhooks",
          createdAt: new Date("2026-01-20T14:30:00Z"),
          isActive: false,
          userId: 1,
          requests: [],
        },
        {
          id: "endpoint-3",
          name: "Test Endpoint",
          slug: "test-endpoint",
          createdAt: new Date("2026-02-01T09:15:00Z"),
          isActive: true,
          userId: undefined,
          requests: [],
        },
      ],
    };

    const error = new Error("Failed to logout");

    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(["user"], mockUser);
    queryClient.setQueryData(["endpoints"], mockEndpoints);

    jest.mocked(logout).mockRejectedValue(error);

    const { result } = renderHook(() => useLogout(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync()).rejects.toThrow(error);

    expect(queryClient.getQueryData(["user"])).toEqual(mockUser);
    expect(queryClient.getQueryData(["endpoints"])).toEqual(mockEndpoints);
  });

  it("returns a pending state when logging out", async () => {
    jest.mocked(logout).mockReturnValue(new Promise(() => {}));

    const { Wrapper } = createQueryWrapper();

    const { result } = renderHook(() => useLogout(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate();
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(true);
    });
    expect(logout).toHaveBeenCalledWith("/logout");
  });
});
