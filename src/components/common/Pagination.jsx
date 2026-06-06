import React from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import Button from './Button';

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange
}) => {
  if (totalPages <= 1) return null;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <nav className="flex items-center justify-center gap-1.5 mt-8 sm:mt-12" aria-label="Pagination">
      {/* Prev button */}
      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        variant="secondary"
        className="!p-2.5 rounded-xl border border-gray-200 dark:border-dark-border"
        aria-label="Previous Page"
      >
        <HiChevronLeft className="w-4 h-4" />
      </Button>

      {/* Page Numbers */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`
            w-10 h-10 flex items-center justify-center rounded-xl text-xs font-bold transition-all duration-200 border
            ${currentPage === page
              ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10'
              : 'bg-white border-gray-250 hover:bg-gray-50 text-gray-700 dark:bg-dark-card dark:border-dark-border dark:text-gray-300 dark:hover:bg-gray-800'
            }
          `}
          aria-current={currentPage === page ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        variant="secondary"
        className="!p-2.5 rounded-xl border border-gray-200 dark:border-dark-border"
        aria-label="Next Page"
      >
        <HiChevronRight className="w-4 h-4" />
      </Button>
    </nav>
  );
};

export default React.memo(Pagination);
