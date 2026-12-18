type PaginationProps = {
  searchParams: URLSearchParams;
  setSearchParams: (params: URLSearchParams) => void;
  totalPages: number;
  pageNumber: number;
};

export const Pagination = ({
  searchParams,
  setSearchParams,
  totalPages,
  pageNumber,
}: PaginationProps) => {
  const changePage = (nextPage: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(nextPage));
    setSearchParams(nextParams);
  };

  return (
    <nav aria-label="Pagination">
      <button type="button" disabled={pageNumber <= 1} onClick={() => changePage(pageNumber - 1)}>
        Previous
      </button>
      <button
        type="button"
        disabled={pageNumber >= totalPages}
        onClick={() => changePage(pageNumber + 1)}
      >
        Next
      </button>
    </nav>
  );
};
