import React from "react";

function Pagination({ currentPage, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">
      {pages.map((num) => (
        <button
          key={num}
          className={num === currentPage ? "page-button active" : "page-button"}
          onClick={() => onChange(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
