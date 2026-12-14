import { describe, it, expect, jest } from "@jest/globals";
import { renderHook, waitFor } from "@testing-library/react";
import { useEndpoint } from "@/features/endpoint/hooks/use-endpoint.hook";
import { getSingleEndpoint } from "@/services/endpoints.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";

import { mockEndpoint } from "../../fixtures/endpoint.fixture";

jest.mock("@/services/endpoints.api", () => ({
  getSingleEndpoint: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("use endpoint", () => {
  it("successfully gets the endpoint", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(getSingleEndpoint).mockResolvedValue(mockEndpoint);

    const { result } = renderHook(() => useEndpoint("endpoint-1"), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockEndpoint);
    expect(getSingleEndpoint).toHaveBeenCalledWith("/endpoint-1");
  });

  it("returns an error when fetching fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to fetch endpoint");
    jest.mocked(getSingleEndpoint).mockRejectedValue(error);

    const { result } = renderHook(() => useEndpoint("endpoint-1"), {
      wrapper: Wrapper,
    });

    await waitFor(() => {
      expect(result.current.isError).toEqual(true);
    });

    expect(result.current.error).toEqual(error);
    expect(result.current.data).toBeUndefined();
  });

  it("returns a pending state while fetching the endpoint", () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(getSingleEndpoint).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useEndpoint("endpoint-1"), {
      wrapper: Wrapper,
    });

    expect(result.current.isPending).toEqual(true);
    expect(result.current.isFetching).toEqual(true);
  });
});
