const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/webhook/`;

export const replay = async <T>(
  path: string,
  url: string,
): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ url }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to replay request");
  }

  return data as T;
};
