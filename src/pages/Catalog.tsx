import { useSearchParams, Outlet } from 'react-router';
import { useEffect } from 'react';
import { CharacterList } from '../../views/characters/characters-list/CharacterList.tsx';
import { useCharacters } from './useCharacters.ts';
import { Pagination } from '../../views/characters/pagination/Pagination.tsx';

export const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageFromUrl = searchParams.get('page');
  const page = pageFromUrl ?? '1';

  const pageNumber = Number(pageFromUrl);
  const isValidPage = Number.isInteger(pageNumber) && pageNumber >= 1;

  useEffect(() => {
    if (!isValidPage) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams, isValidPage]);

  const { charactersData, totalPages, error, isLoading } = useCharacters(Number(page), isValidPage);

  return (
    <div>
      <p>Page: {page}</p>
      {isValidPage && totalPages !== null && !error && (
        <Pagination
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          totalPages={totalPages}
          pageNumber={pageNumber}
        />
      )}
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <CharacterList characters={charactersData} />
      )}
      <Outlet />
    </div>
  );
};
