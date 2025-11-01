import { useState, useMemo } from 'react';

export interface PaginationConfig {
  itemsPerPage?: number;
  initialPage?: number;
}

export interface PaginationResult<T> {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  paginatedData: T[];
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  nextPage: () => void;
  previousPage: () => void;
  firstPage: () => void;
  lastPage: () => void;
}

export function usePagination<T>(
  data: T[],
  config: PaginationConfig = {}
): PaginationResult<T> {
  const { itemsPerPage = 20, initialPage = 1 } = config;

  const [currentPage, setCurrentPage] = useState(initialPage);
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const validCurrentPage = Math.min(Math.max(1, currentPage), totalPages || 1);

  const paginatedData = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, validCurrentPage, itemsPerPage]);

  const startIndex = totalItems === 0 ? 0 : (validCurrentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(validCurrentPage * itemsPerPage, totalItems);

  const hasNextPage = validCurrentPage < totalPages;
  const hasPreviousPage = validCurrentPage > 1;

  const nextPage = () => {
    if (hasNextPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const previousPage = () => {
    if (hasPreviousPage) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const firstPage = () => {
    setCurrentPage(1);
  };

  const lastPage = () => {
    setCurrentPage(totalPages);
  };

  useMemo(() => {
    if (validCurrentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, validCurrentPage]);

  return {
    currentPage: validCurrentPage,
    setCurrentPage,
    paginatedData,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    totalItems,
    startIndex,
    endIndex,
    nextPage,
    previousPage,
    firstPage,
    lastPage,
  };
}
