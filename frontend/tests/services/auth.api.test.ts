import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import { register, login, user, logout } from "@/services/auth.api";

import type { RegisterData, LoginData } from "@/types/auth.types";

interface AuthResponse {
  message: string;
  token?: string;
}

interface UserResponse {
  id: string;
  email: string;
  name: string;
}

const API_BASE_URL = "http://localhost:3001/api/auth";

const registerData: RegisterData = {
  email: "test@example.com",
  password: "Password123!",
};

const loginData: LoginData = {
  email: "test@example.com",
  password: "Password123!",
};

const mockResponse = (data: unknown, ok: boolean = true): Response => {
  return {
    ok,
    json: jest.fn<() => Promise<unknown>>().mockResolvedValue(data),
  } as unknown as Response;
};

const mockErrorResponse = (data: unknown, ok: boolean = false): Response => {
  return {
    ok,
    json: jest.fn<() => Promise<unknown>>().mockResolvedValue(data),
  } as unknown as Response;
};

describe("Auth service", () => {
  let fetchMock: jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    fetchMock = jest.fn<typeof fetch>();

    globalThis.fetch = fetchMock;
  });

  afterEach(() => {
    fetchMock.mockReset();
  });

  describe("Register", () => {
    it("Registers a user successfully", async () => {
      fetchMock.mockResolvedValue(mockResponse({ message: "success" }));
      const result = await register("/register", registerData);

      expect(result).toEqual({ message: "success" });
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(registerData),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("throws an error when user already exists", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "Email already exists" }),
      );

      await expect(register("/register", registerData)).rejects.toThrow(
        "Email already exists",
      );
    });

    it("throws an error when registration fails", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "Failed to register user" }),
      );

      await expect(register("/register", registerData)).rejects.toThrow(
        "Failed to register user",
      );
    });
  });
  describe("login", () => {
    it("logins a user successfully", async () => {
      fetchMock.mockResolvedValue(mockResponse({ message: "success" }));
      const result = await login("/login", loginData);

      expect(result).toEqual({ message: "success" });

      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(loginData),
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("throws an error when credentials are invalid", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "Invalid credentials" }),
      );

      await expect(login("/login", loginData)).rejects.toThrow(
        "Invalid credentials",
      );
    });

    it("throws an error when email or password are invalid", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "Invalid email or password" }),
      );

      await expect(login("/login", loginData)).rejects.toThrow(
        "Invalid email or password",
      );
    });
  });
  describe("user", () => {
    it("successfully retrieves user data", async () => {
      const mockUserData: UserResponse = {
        id: "user-1",
        name: "Test User",
        email: "test@example.com",
      };

      fetchMock.mockResolvedValue(mockResponse(mockUserData));
      const result = await user("/user");

      expect(result).toEqual(mockUserData);
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/auth/user",
        {
          method: "GET",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("throws an error when user is not found", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "User not found" }),
      );

      await expect(user("/login")).rejects.toThrow("User not found");
    });

    it("uses user not found error as a fallback error", async () => {
      fetchMock.mockResolvedValue(mockErrorResponse({}));

      await expect(user("/login")).rejects.toThrow("User not found");
    });
  });
  describe("logout", () => {
    it("successfully logs out and returns response data", async () => {
      fetchMock.mockResolvedValue(mockResponse({ message: "Logged out" }));
      const result = await logout("/logout");

      expect(result).toEqual({ message: "Logged out" });
      expect(fetchMock).toHaveBeenCalledWith(
        "http://localhost:3001/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        },
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("throws an API error when logout fails", async () => {
      fetchMock.mockResolvedValue(
        mockErrorResponse({ error: "Failed to logout" }),
      );

      await expect(logout("/dashboard")).rejects.toThrow("Failed to logout");
    });

    it("throws Failed to logout as a fallback error", async () => {
      fetchMock.mockResolvedValue(mockErrorResponse({}));

      await expect(logout("/dashboard")).rejects.toThrow("Failed to logout");
    });
  });
});
