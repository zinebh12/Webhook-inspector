import { useState } from "react";
import { useReplay } from "../hooks/use-replay.hook";

import type { ToastVariant } from "@/components/ui/Toast";

import Toast from "@/components/ui/Toast";

const ReplayBtn = ({
  requestId,
  url,
}: {
  requestId: string;
  url: string | undefined;
}) => {
  const [toast, setToast] = useState<{
    title: string;
    message: string;
    variant: ToastVariant;
  } | null>();

  const replayMutation = useReplay();

  const handleOnClick = () => {
    console.log(url, requestId);

    if (url && requestId) {
      replayMutation.mutate(
        { url, requestId },
        {
          onSuccess: () => {
            setToast({
              ...toast,
              title: "Webhook replayed!",
              message: "Your webhook was successfully replayed.",
              variant: "success",
            });
          },
          onError: () => {
            setToast({
              ...toast,
              title: "Error replaying webhook!",
              message: "Cannot replay webhook, try again later.",
              variant: "error",
            });
          },
        },
      );
    }
  };

  return (
    <>
      <button onClick={handleOnClick}>Replay</button>
      {toast && (
        <Toast
          title={toast.title}
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default ReplayBtn;
