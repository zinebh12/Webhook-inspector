import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { copyToClipboard } from "@/utils/copyToClipboard";
import type { Toast } from "@/types/toast.types";

// jest.mock("@/utils/copyToClipboard", () => ({
//   copyToClipboard: jest.fn(),
// }));

const mockSuccessToast = {
  title: "Copied!",
  message: "Content copied to clipboard",
  variant: "success" as const,
};

const mockFailedToast = {
  title: "Copy failed",
  message: "Could not copy content to clipboard",
  variant: "error" as const,
};

describe("copy to clipboard", () => {
  const setToast = jest.fn();
  const mockWriteText = jest.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    jest.clearAllMocks();

    mockWriteText.mockResolvedValue(undefined);

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: mockWriteText,
      },
    });
  });

  it("successfully copies to clipboard", async () => {
    await copyToClipboard("Hello!", mockSuccessToast, setToast);

    expect(mockWriteText).toHaveBeenCalledWith("Hello!");
    expect(setToast).toHaveBeenCalledWith(mockSuccessToast);
  });

  it("copies the object as a formatted JSON", async () => {
    const mockObject = {
      name: "GitHub",
      event: "push",
    };

    await copyToClipboard(mockObject, mockSuccessToast, setToast);

    expect(mockWriteText).toHaveBeenCalledWith(
      JSON.stringify(mockObject, null, 2),
    );
    expect(setToast).toHaveBeenCalledWith(mockSuccessToast);
  });

  it("does nothing if content is undefined", async () => {
    await copyToClipboard(undefined, mockFailedToast, setToast);

    expect(mockWriteText).not.toHaveBeenCalled();
    expect(setToast).not.toHaveBeenCalled();
  });

  it("shows an error toast if copying fails", async () => {
    const error = new Error("Clipboard error");
    mockWriteText.mockRejectedValueOnce(error);
    await copyToClipboard("Hello!", mockSuccessToast, setToast);

    expect(mockWriteText).toHaveBeenCalledWith("Hello!");
    expect(setToast).toHaveBeenCalledWith(mockFailedToast);
  });
});
