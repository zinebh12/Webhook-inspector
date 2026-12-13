import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook, waitFor } from "@testing-library/react";
import { usePatchEndpoint } from "@/features/isActive/hooks/use-active.hook";
import { patchActiveEndpoint } from "@/services/endpoints.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import type { EndpointResponse, toggleIsActive } from "@/types/endpoints.types";
import { prefix } from "@fortawesome/free-solid-svg-icons/faZap";

jest.mock("@/services/endpoints.api", () => ({
  patchActiveEndpoint: jest.fn(),
}));

const previousEndpoint: toggleIsActive = {
  id: "endpoint-1",
  isActive: false,
};

const updatedEndpoint: toggleIsActive = {
  id: "endpoint-1",
  isActive: true,
};

describe("use patch endpoint hook", () => {
  it("successfully patches the endpoint", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    const cancelQueriesSpy = jest.spyOn(queryClient, "cancelQueries");
    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData(["endpoint", "endpoint-1"], previousEndpoint);

    jest.mocked(patchActiveEndpoint).mockResolvedValue("endpoint-1");

    const { result } = renderHook(() => usePatchEndpoint(), {
      wrapper: Wrapper,
    });

    await result.current.mutateAsync(updatedEndpoint);

    expect(patchActiveEndpoint).toHaveBeenCalledWith("/endpoint-1", {
      isActive: true,
    });

    expect(
      queryClient.getQueryData<EndpointResponse>(["endpoint", "endpoint-1"]),
    ).toEqual(updatedEndpoint);

    expect(cancelQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoint", "endpoint-1"],
    });

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoint", "endpoint-1"],
    });
  });

  it("throws an error if it fails to patch the endpoint", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    const error = new Error("Failed to patch endpoint");
    const invalidateQueriesSpy = jest.spyOn(queryClient, "invalidateQueries");

    queryClient.setQueryData(["endpoint", "endpoint-1"], previousEndpoint);

    jest.mocked(patchActiveEndpoint).mockRejectedValue(error);

    const { result } = renderHook(() => usePatchEndpoint(), {
      wrapper: Wrapper,
    });

    await expect(result.current.mutateAsync(previousEndpoint)).rejects.toThrow(
      error,
    );

    expect(patchActiveEndpoint).toHaveBeenCalledWith("/endpoint-1", {
      isActive: false,
    });

    expect(
      queryClient.getQueryData<EndpointResponse>(["endpoint", "endpoint-1"]),
    ).toEqual(previousEndpoint);

    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: ["endpoint", "endpoint-1"],
    });
  });

  it("updates the cache optimistically while the request is pending", async () => {
    const { Wrapper, queryClient } = createQueryWrapper();

    queryClient.setQueryData(["endpoint", "endpoint-1"], previousEndpoint);

    jest.mocked(patchActiveEndpoint).mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => usePatchEndpoint(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate(updatedEndpoint);
    });

    await waitFor(() => {
      expect(
        queryClient.getQueryData<EndpointResponse>(["endpoint", "endpoint-1"]),
      ).toEqual(updatedEndpoint);
    });

    expect(patchActiveEndpoint).toHaveBeenCalledWith("/endpoint-1", {
      isActive: true,
    });

    expect(result.current.isPending).toBe(true);
  });
});
