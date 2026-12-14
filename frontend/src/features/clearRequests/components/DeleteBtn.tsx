import { useClearHooks } from "../hooks/use-clear-requests.hook";
import { useRequests } from "@/features/requests/hooks/use-requests.hook";

import Toast from "@/components/ui/Toast";
import type { ToastVariant } from "@/types/toast.types";

import { useState } from "react";

const DeleteBtn = ({ id }: { id: string | undefined }) => {
  const clearHooksMutation = useClearHooks();
  const { data: requests } = useRequests(id, "", 1);

  const [toast, setToast] = useState<{
    title: string;
    message: string;
    variant: ToastVariant;
  } | null>();

  const handleClear = () => {
    if (!id) return;

    clearHooksMutation.mutate(id, {
      onSuccess: () => {
        setToast({
          title: "Hooks cleared!",
          message: "Your endpoint is hooks free!",
          variant: "success",
        });
      },
      onError: () => {
        setToast({
          title: "Something went wrong",
          message: "We couldn't clear the hooks. Please try again.",
          variant: "error",
        });
      },
    });
  };

  return (
    <>
      <button
        disabled={requests?.total === 0}
        onClick={handleClear}
        className="flex items-center gap-2
    rounded-lg underline md:no-underline md:border border-border-default
    md:bg-request-background md:px-3 py-2
    text-sm font-medium text-request-method
    transition-all duration-200
    hover:border-border-hover
    hover:bg-card-hover
    hover:text-text-primary
    active:scale-[0.98]
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-border-focus
    focus-visible:ring-offset-2
    focus-visible:ring-offset-app-background
    cursor-pointer
    disabled:opacity-40
    disabled:cursor-not-allowed
    disabled:pointer-events-none
    disabled:hover:bg-transparent
    disabled:hover:border-border-default
    disabled:active:scale-100
    "
      >
        Clear all hooks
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

export default DeleteBtn;
