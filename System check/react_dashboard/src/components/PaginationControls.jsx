import React from 'react';
import { Pagination } from 'react-bootstrap';

export default function PaginationControls({ currentPage, totalItems, itemsPerPage, setCurrentPage }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const maxButtons = 5;

  if (totalPages <= 1) return null;

  let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
  let endPage = startPage + maxButtons - 1;
  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <Pagination>
      <Pagination.Prev disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} />
      {pageNumbers.map(num => (
        <Pagination.Item
          key={num}
          active={currentPage === num}
          onClick={() => setCurrentPage(num)}
        >
          {num}
        </Pagination.Item>
      ))}
      <Pagination.Next disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} />
    </Pagination>
  );
}
