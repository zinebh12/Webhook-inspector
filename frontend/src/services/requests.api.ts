const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api/webhook/endpoints`;

export const getRequests = async <T>(path: string): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to fetch requests");
  }

  return data as T;
};

export const clearHooks = async (path: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to clear requests");
  }
};
