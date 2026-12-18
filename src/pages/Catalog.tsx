import { useSearchParams } from 'react-router';
import { useEffect } from 'react';
import { CharacterList } from '../../views/characters/characters-list/CharacterList.tsx';
import { useCharacters } from './useCharacters.ts';

export const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageFromUrl = searchParams.get('page');
  const page = pageFromUrl ?? '1';

  const pageNumber = Number(pageFromUrl);
  const isValidPage = Number.isInteger(pageNumber) && pageNumber >= 1;

  const changePage = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(pageNumber + 1));
    setSearchParams(nextParams);
  };

  useEffect(() => {
    if (!isValidPage) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams, isValidPage]);

  const { charactersData, error } = useCharacters(Number(page), isValidPage);

  return (
    <div>
      <p>Page: {page}</p>
      <button
        onClick={() => {
          changePage();
        }}
      >
        Next
      </button>
      {error ? <p role="alert">{error}</p> : <CharacterList characters={charactersData} />}
    </div>
  );
};
