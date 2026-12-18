import { useEffect, useState } from 'react';
import { getCharacters } from '../../entities/api/api.ts';
import type { CharactersResponse } from './types.ts';

type RequestError = {
  page: number;
  message: string;
};

export const useCharacters = (page: number, isValidPage: boolean) => {
  const [response, setResponse] = useState<{
    page: number;
    data: CharactersResponse;
  } | null>(null);
  const [requestError, setRequestError] = useState<RequestError | null>(null);

  useEffect(() => {
    if (!isValidPage) return;

    let ignore = false;

    async function loadCharacters() {
      try {
        const characters = await getCharacters(page);

        if (!ignore) {
          setResponse({ page, data: characters });
          setRequestError(null);
        }
      } catch {
        if (!ignore) {
          setRequestError({ page, message: "Couldn't load characters." });
        }
      }
    }

    void loadCharacters();

    return () => {
      ignore = true;
    };
  }, [isValidPage, page]);

  const error = isValidPage && requestError?.page === page ? requestError.message : null;

  const currentData = response?.page === page ? response.data : null;

  return {
    charactersData: currentData?.results ?? [],
    totalPages: currentData?.info.pages ?? null,
    error,
    isLoading: isValidPage && currentData === null && error === null,
  };
};
