const Pagination = ({ total, limit, currentPage, setCurrentPage }) => {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  return (
    <div className="pagination-container">
      <button
        disabled={currentPage === 1}
        onClick={() => {
          setCurrentPage((prev) => prev - 1);
          window.scrollTo(0, 0);
        }}
      >
        Previous
      </button>

      <span className="page-info">
        Page <strong>{currentPage}</strong> of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => {
          setCurrentPage((prev) => prev + 1);
          window.scrollTo(0, 0);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
