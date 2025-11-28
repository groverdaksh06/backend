import React from 'react';

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  const handlePrev = () => {
    if (!prevDisabled) onPageChange(page - 1);
  };

  const handleNext = () => {
    if (!nextDisabled) onPageChange(page + 1);
  };

  return (
    <div className="pagination">
      <button onClick={handlePrev} disabled={prevDisabled}>
        Prev
      </button>
      <span className="page-info">
        Page {page} of {totalPages}
      </span>
      <button onClick={handleNext} disabled={nextDisabled}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
