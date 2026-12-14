import { describe, it, expect, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";
import { useReplay } from "@/features/replay/hooks/use-replay.hook";
import { replay } from "@/services/replay.api";
import { createQueryWrapper } from "../../lib/tanStack-provider-mock";
import { mockRequest } from "../../fixtures/request.fixture";

jest.mock("@/services/replay.api", () => ({
  replay: jest.fn(),
}));

describe("replay hook", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it("successfully replays a request", async () => {
    const { Wrapper } = createQueryWrapper();

    jest.mocked(replay).mockResolvedValue(mockRequest);

    const { result } = renderHook(() => useReplay(), {
      wrapper: Wrapper,
    });

    const response = await result.current.mutateAsync({
      url: "http://localhost:3001/slug-1",
      requestId: "request-1",
    });

    expect(replay).toHaveBeenCalledWith(
      "request-1/replay",
      "http://localhost:3001/slug-1",
    );

    expect(response).toEqual(mockRequest);
  });

  it("throws an error if replaying a request fails", async () => {
    const { Wrapper } = createQueryWrapper();

    const error = new Error("Failed to replay request");

    jest.mocked(replay).mockRejectedValue(error);

    const { result } = renderHook(() => useReplay(), {
      wrapper: Wrapper,
    });

    await expect(
      result.current.mutateAsync({
        url: "http://localhost:3001/slug-1",
        requestId: "request-1",
      }),
    ).rejects.toThrow(error);

    expect(replay).toHaveBeenCalledWith(
      "request-1/replay",
      "http://localhost:3001/slug-1",
    );
  });
});
