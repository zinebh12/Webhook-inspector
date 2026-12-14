import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { useRegister } from "@/features/register/hooks/use-register.hook";
import { register } from "@/services/auth.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { RegisterData, AuthResponse } from "@/types/auth.types";

jest.mock("@/services/auth.api", () => ({
  register: jest.fn(),
}));

const mockRegister: RegisterData = {
  email: "user@example.com",
  password: "test123",
};

const mockAuthResponse: AuthResponse = {
  id: "user-1",
  email: "user@example.com",
};

describe("use register", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("successfully registers", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(register).mockResolvedValue(mockAuthResponse);

    const { result } = renderHook(() => useRegister(), {
      wrapper: Wrapper,
    });

    const response = await result.current.mutateAsync(mockRegister);

    expect(register).toHaveBeenCalledWith("/register", mockRegister);
    expect(response).toEqual(mockAuthResponse);
  });
  it("throws an error if register fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to register");

    jest.mocked(register).mockRejectedValue(error);

    const { result } = renderHook(() => useRegister(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync(mockRegister)).rejects.toThrow(
      error,
    );

    expect(register).toHaveBeenCalledWith("/register", mockRegister);
  });
  it("remains pending while register is not resolved", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(register).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useRegister(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate(mockRegister);
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(true);
    });

    expect(register).toHaveBeenCalledWith("/register", mockRegister);
  });
});
