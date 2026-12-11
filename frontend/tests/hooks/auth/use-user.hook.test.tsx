import { describe, it, expect, jest } from "@jest/globals";
import { renderHook, waitFor } from "@testing-library/react";
import { useUser } from "@/features/auth/hook/use-user.hook";
import { user } from "@/services/auth.api";
import type { User } from "@/types/auth.types";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";

jest.mock("@/services/auth.api", () => ({
  user: jest.fn(),
}));

const mockUser: User = {
  id: 1,
  email: "test@example.com",
  name: "Test User",
};

describe("use user", () => {
  it("succesfully fetches the user", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(user).mockResolvedValue(mockUser);

    const { result } = renderHook(() => useUser(), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockUser);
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
