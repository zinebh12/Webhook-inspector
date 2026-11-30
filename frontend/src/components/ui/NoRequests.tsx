import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAnchorLock, faTerminal } from "@fortawesome/free-solid-svg-icons";

const NoRequests = () => {
  return (
    <div
      className="flex flex-col items-center justify-center h-full p-6 text-center"
    >
      <div
        className="flex items-center justify-center
        h-16 w-16 rounded-2xl bg-pink-500/10
        border border-pink-500/20 mb-5"
      >
        <FontAwesomeIcon
          icon={faAnchorLock}
          className="h-8 w-8 text-pink-400"
        />
      </div>

      <h3 className="text-lg font-semibold text-text-primary">
        No requests yet
      </h3>

      <p
        className="text-sm text-text-secondary
        max-w-sm mt-2 leading-relaxed"
      >
        Your endpoint is ready and waiting. Send a webhook request to see it
        appear here.
      </p>

      <div
        className="mt-6 w-full max-w-md rounded-xl
        border border-border-default bg-card-background p-4
        text-left space-y-3"
      >
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-semibold
            tracking-wider text-pink-400"
          >
            GETTING STARTED
          </span>
          <FontAwesomeIcon
            icon={faTerminal}
            className="h-4 w-4 text-text-secondary"
          />
        </div>

        <p className="text-xs text-text-secondary">
          Send a test request to your webhook URL:
        </p>

        <div
          className="flex items-center justify-between
          gap-2 rounded-lg bg-json-background p-3"
        >
          <code className="text-xs text-text-primary truncate">
            curl -X POST YOUR_WEBHOOK_URL
          </code>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-5">
        <span
          className="h-2 w-2 rounded-full
          bg-pink-500 animate-pulse"
        />
        <span className="text-xs text-text-secondary">
          Waiting for incoming requests...
        </span>
      </div>
    </div>
  );
};

export default NoRequests;
