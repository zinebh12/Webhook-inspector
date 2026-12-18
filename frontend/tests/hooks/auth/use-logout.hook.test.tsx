import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useLogout } from "@/features/auth/hook/use-logout.hook";
import { logout } from "@/services/auth.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { mockAuthResponse } from "../../fixtures/user.fixture";
import { mockEndpoints } from "../../fixtures/endpoint.fixture";
import { useRouter } from "next/navigation";

jest.mock("@/services/auth.api", () => ({
  logout: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

const mockReplace = jest.fn();
const mockRefresh = jest.fn();

jest.mocked(useRouter).mockReturnValue({
  push: jest.fn(),
  replace: mockReplace,
  refresh: mockRefresh,
  back: jest.fn(),
  forward: jest.fn(),
  prefetch: jest.fn(),
  bfcacheId: "",
});

describe("logout", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("successfully logs the user out", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(["user"], mockAuthResponse);
    queryClient.setQueryData(["endpoints"], mockEndpoints);

    jest.mocked(logout).mockResolvedValue({ message: "Logged out" });

    const { result } = renderHook(() => useLogout(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync();

    expect(logout).toHaveBeenCalledWith("/logout");
    expect(queryClient.getQueryData(["user"])).toBeUndefined();
    expect(queryClient.getQueryData(["endpoints"])).toBeUndefined();
    expect(mockReplace).toHaveBeenCalledWith("/");
    expect(mockRefresh).toHaveBeenCalled();
  });

  it("does not remove cached queries when logout fails", async () => {
    const error = new Error("Failed to logout");

    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(["user"], mockAuthResponse);
    queryClient.setQueryData(["endpoints"], mockEndpoints);

    jest.mocked(logout).mockRejectedValue(error);

    const { result } = renderHook(() => useLogout(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync()).rejects.toThrow(error);

    expect(mockReplace).not.toHaveBeenCalled();
    expect(queryClient.getQueryData(["user"])).toEqual(mockAuthResponse);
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
