import { describe, it, expect, jest } from "@jest/globals";
import { renderHook, waitFor } from "@testing-library/react";
import { useUser } from "@/features/auth/hook/use-user.hook";
import { user } from "@/services/auth.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { mockAuthResponse } from "../../fixtures/user.fixture";

jest.mock("@/services/auth.api", () => ({
  user: jest.fn(),
}));

describe("use user", () => {
  it("succesfully fetches the user", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(user).mockResolvedValue(mockAuthResponse);

    const { result } = renderHook(() => useUser(), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockAuthResponse);
    expect(user).toHaveBeenCalledWith("/user");
  });

  it("returns an error when fetching fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to fetch user");
    jest.mocked(user).mockRejectedValue(error);

    const { result } = renderHook(() => useUser(), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isError).toEqual(true);
    });
    expect(result.current.isError).toBe(true);

    expect(result.current.error).toEqual(error);
    expect(result.current.data).toBeUndefined();
  });

  it("returns a pending state while fetching the user", () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(user).mockResolvedValue(new Promise(() => {}));

    const { result } = renderHook(() => useUser(), {
      wrapper: Wrapper,
    });

    expect(result.current.isPending).toEqual(true);
    expect(result.current.isFetching).toEqual(true);
  });
});
