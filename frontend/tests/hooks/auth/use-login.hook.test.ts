import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useLogin } from "@/features/login/hooks/use-login.hook";
import { login } from "@/services/auth.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { LoginData, AuthResponse } from "@/types/auth.types";

jest.mock("@/services/auth.api", () => ({
  login: jest.fn(),
}));

const mockLogin: LoginData = {
  email: "user@example.com",
  password: "test123",
};

const mockAuthResponse: AuthResponse = {
  id: "user-1",
  email: "user@example.com",
};

describe("use login", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("successfully logs in", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(login).mockResolvedValue(mockAuthResponse);

    const { result } = renderHook(() => useLogin(), {
      wrapper: Wrapper,
    });

    const response = await result.current.mutateAsync(mockLogin);

    expect(login).toHaveBeenCalledWith("/login", mockLogin);
    expect(response).toEqual(mockAuthResponse);
  });
  it("throws an error if login fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to login");

    jest.mocked(login).mockRejectedValue(error);

    const { result } = renderHook(() => useLogin(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync(mockLogin)).rejects.toThrow(error);

    expect(login).toHaveBeenCalledWith("/login", mockLogin);
  });
  it("remains pending while login is not resolved", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(login).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useLogin(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate(mockLogin);
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(true);
    });

    expect(login).toHaveBeenCalledWith("/login", mockLogin);
  });
});
