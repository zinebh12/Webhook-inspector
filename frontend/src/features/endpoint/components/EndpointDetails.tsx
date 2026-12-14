import { useState } from "react";

import { EndpointResponse } from "@/types/endpoints.types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-regular-svg-icons";
import IsActive from "@/features/isActive/components/IsActive";
import Toast from "@/components/ui/Toast";
import type { ToastVariant } from "@/types/toast.types";

import { copyToClipboard } from "@/utils/copyToClipboard";

import DeleteBtn from "@/features/clearRequests/components/DeleteBtn";

const EndpointDetails = ({
  endpoint,
}: {
  endpoint: EndpointResponse | undefined;
}) => {
  const [toast, setToast] = useState<{
    title: string;
    message: string;
    variant: ToastVariant;
  } | null>();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-card-background w-full py-3 px-4 border-b border-border-default">
      {/* Endpoint information */}
      <div className="min-w-0 flex-1 space-y-2">
        <h2 className="capitalize text-text-primary text-lg sm:text-xl font-semibold truncate">
          {endpoint?.endpoint.name}
        </h2>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm">
          <h5 className="text-text-secondary shrink-0">Webhook URL:</h5>

          <span
            onClick={() => {
              copyToClipboard(
                endpoint?.fullUrl,
                {
                  title: "URL copied!",
                  message: "Your webhook URL was successfully copied.",
                  variant: "success",
                },
                setToast,
              );
            }}
            className="text-pink-500 font-mono hover:underline cursor-pointer break-all min-w-0"
          >
            {endpoint?.fullUrl}
          </span>

          <button
            className="cursor-pointer text-gray-400 hover:text-pink-500 shrink-0"
            onClick={() => {
              copyToClipboard(
                endpoint?.fullUrl,
                {
                  title: "URL copied!",
                  message: "Your webhook URL was successfully copied.",
                  variant: "success",
                },
                setToast,
              );
            }}
          >
            <FontAwesomeIcon icon={faCopy} />
          </button>

          {toast && (
            <Toast
              title={toast.title}
              message={toast.message}
              variant={toast.variant}
              onClose={() => setToast(null)}
            />
          )}
        </div>
      </div>

      {/* Endpoint actions */}
      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
        <IsActive endpoint={endpoint?.endpoint} />
        <DeleteBtn id={endpoint?.endpoint.id} />
      </div>
    </div>
  );
};

export default EndpointDetails;
