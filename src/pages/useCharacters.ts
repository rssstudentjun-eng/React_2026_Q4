import { useEffect, useState } from 'react';
import { getCharacters } from '../../entities/api/api.ts';
import type { CharactersResponse } from './types.ts';

type RequestError = {
  page: number;
  search: string;
  message: string;
};

export const useCharacters = (page: number, isValidPage: boolean, search: string) => {
  const [response, setResponse] = useState<{
    page: number;
    search: string;
    data: CharactersResponse;
  } | null>(null);
  const [requestError, setRequestError] = useState<RequestError | null>(null);

  useEffect(() => {
    if (!isValidPage) return;

    let ignore = false;

    async function loadCharacters() {
      try {
        const characters = await getCharacters(page, search);

        if (!ignore) {
          setResponse({ page, search, data: characters });
          setRequestError(null);
        }
      } catch {
        if (!ignore) {
          setRequestError({ page, search, message: "Couldn't load characters." });
        }
      }
    }

    void loadCharacters();

    return () => {
      ignore = true;
    };
  }, [isValidPage, page, search]);

  const error =
    isValidPage && requestError?.page === page && requestError.search === search
      ? requestError.message
      : null;

  const currentData = response?.page === page && response.search === search ? response.data : null;

  return {
    charactersData: currentData?.results ?? [],
    totalPages: currentData?.info.pages ?? null,
    error,
    isLoading: isValidPage && currentData === null && error === null,
  };
};
