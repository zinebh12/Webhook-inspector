import {
  describe,
  it,
  expect,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals";

import { register, login } from "@/services/auth.api";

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
});
