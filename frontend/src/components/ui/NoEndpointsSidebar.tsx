import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode } from "@fortawesome/free-solid-svg-icons/faCode";

import type { Endpoint, Endpoints } from "@/types/endpoints.types";

const NoEndpointsSideBar = ({
  endpoints,
}: {
  endpoints: Endpoints | undefined;
}) => {
  return (
    <>
      {((endpoints ?? []) as Endpoint[]).length === 0 && (
        <div className="mx-2 flex flex-col items-center px-4 py-6 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10 text-pink-500">
            <FontAwesomeIcon icon={faCode} />
          </div>

          <h3 className="mb-1 text-sm font-semibold text-white">
            No endpoints yet
          </h3>

          <p className="mb-4 text-xs leading-relaxed text-gray-400">
            Create an endpoint to start inspecting webhook requests.
          </p>
        </div>
      )}
    </>
  );
};

export default NoEndpointsSideBar;
