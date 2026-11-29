import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";
import { WebhookRequests } from "@/types/requests.types";
import { getVisiblePages } from "@/utils/getVisiblePages";

const Pagination = ({
  requests,
  currentPage,
  onPageChange,
}: {
  requests?: WebhookRequests;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  onPageChange: (page: number) => void;
}) => {
  const visiblePages = getVisiblePages(requests, currentPage);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-white/10 py-4">
      <p className="text-xs text-muted-foreground text-center sm:text-left shrink-0">
        Showing <span className="text-foreground">{requests?.data.length}</span>{" "}
        of <span className="text-foreground">{requests?.total}</span> requests
      </p>

      <div className="flex items-center justify-center gap-1 overflow-x-auto max-w-full">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="cursor-pointer flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 text-muted-foreground disabled:opacity-40"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        {visiblePages.map((page, index) =>
          page === "..." ? (
            <span
              key={`dots-${index}`}
              className="px-1 text-sm text-muted-foreground shrink-0"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(Number(page))}
              className={`cursor-pointer flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sm ${
                currentPage === page
                  ? "bg-text-pinkest text-white"
                  : "text-muted-foreground hover:bg-white/5"
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          disabled={currentPage === requests?.totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="cursor-pointer flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 text-muted-foreground disabled:opacity-40"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
