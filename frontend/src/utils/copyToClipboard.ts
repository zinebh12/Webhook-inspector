import type { Toast } from "@/types/toast.types";

export const copyToClipboard = async (
  clipped: string | Record<string, string> | undefined,
  toast: Toast,
  setToast: (toast: Toast) => void,
) => {
  if (clipped === undefined) return;

  const content =
    typeof clipped === "string" ? clipped : JSON.stringify(clipped, null, 2);
  try {
    await navigator.clipboard.writeText(content);

    setToast(toast);
  } catch {
    setToast({
      title: "Copy failed",
      message: "Could not copy content to clipboard",
      variant: "error",
    });
  }
};
