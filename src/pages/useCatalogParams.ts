import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export const useCatalogParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageFromUrl = searchParams.get('page');
  const page = pageFromUrl ?? '1';
  const pageNumber = Number(pageFromUrl);
  const isValidPage = Number.isInteger(pageNumber) && pageNumber >= 1;
  const search = searchParams.get('search')?.trim() ?? '';

  const handleSearch = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    const name = value.trim();

    if (name) {
      nextParams.set('search', name);
    } else {
      nextParams.delete('search');
    }

    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  useEffect(() => {
    if (!isValidPage) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams, isValidPage]);

  return {
    page,
    pageNumber,
    isValidPage,
    search,
    searchParams,
    setSearchParams,
    handleSearch,
  };
};
