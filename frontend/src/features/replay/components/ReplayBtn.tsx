import { useState } from "react";
import { useReplay } from "../hooks/use-replay.hook";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/free-regular-svg-icons/faCirclePlay";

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
      <button
        onClick={handleOnClick}
        className="cursor-pointer bg-button-primary hover:bg-button-primary-hover text-text-primary px-2 py-1 rounded-md flex items-center gap-1"
      >
        <FontAwesomeIcon icon={faCirclePlay} />
        <span>Replay</span>
      </button>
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
