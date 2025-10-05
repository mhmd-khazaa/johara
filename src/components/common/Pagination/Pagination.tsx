// common/Pagination/Pagination.tsx
import React from "react";

interface Props {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function PaginationProject({
  totalPages,
  currentPage,
  onPageChange,
}: Props) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-center gap-2 py-6 text-white mt-4">
      <button
        className="px-2 py-1 text-sm hover:text-[#ACC1AB] disabled:opacity-50"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Previous
      </button>

      {pageNumbers.map((page, index) => {
        if (page === "...") {
          return (
            <span key={`ellipsis-${index}`} className="px-2 py-1 text-sm">
              ...
            </span>
          );
        }

        const n = page as number;
        const isActive = currentPage === n;

        return (
          <button
            key={`page-${n}`}
            onClick={() => onPageChange(n)}
            aria-current={isActive ? "page" : undefined}
            className={`px-3 py-1 rounded text-sm ${
              isActive ? "bg-[#ACC1AB] text-white" : "hover:bg-gray-700"
            }`}
          >
            {n}
          </button>
        );
      })}

      <button
        className="px-2 py-1 text-sm hover:text-[#ACC1AB] disabled:opacity-50"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>
    </div>
  );
}
