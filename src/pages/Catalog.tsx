import { Outlet } from 'react-router';
import { CharacterList } from '../../views/characters/characters-list/CharacterList.tsx';
import { useCharacters } from './useCharacters.ts';
import { Pagination } from '../../views/characters/pagination/Pagination.tsx';
import { InputBlock } from '../../views/characters/input-block/InputBlock.tsx';
import { useCatalogParams } from './useCatalogParams.ts';
import s from '../styles/Pages.module.scss';

export const Catalog = () => {
  const { page, pageNumber, isValidPage, search, searchParams, setSearchParams, handleSearch } =
    useCatalogParams();

  const { charactersData, totalPages, error, isLoading } = useCharacters(
    pageNumber,
    isValidPage,
    search,
  );

  return (
    <section className={s.catalogSection}>
      <p>Page: {page}</p>
      {isValidPage && totalPages !== null && !error && (
        <div>
          <Pagination
            searchParams={searchParams}
            setSearchParams={setSearchParams}
            totalPages={totalPages}
            pageNumber={pageNumber}
          />
          <InputBlock onSearch={handleSearch} />
        </div>
      )}
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <CharacterList characters={charactersData} />
      )}
      <Outlet />
    </section>
  );
};
