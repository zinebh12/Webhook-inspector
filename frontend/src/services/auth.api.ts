import type {
  RegisterData,
  LoginData,
  RegisterError,
} from "@/types/auth.types";
const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/auth`;

export const register = async <T>(
  path: string,
  user: RegisterData,
): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(user),
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error) as RegisterError;
    error.details = data.details;
    throw error;
  }
  return data as T;
};

export const login = async <T>(path: string, user: LoginData): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(user),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Invalid email or password");
  }

  return data as T;
};

export const user = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    credentials: "include",
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "User not found");
  }

  return data as T;
};

export const logout = async (path: string) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to logout");
  }

  return data;
};
