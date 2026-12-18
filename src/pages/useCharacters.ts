import { useEffect, useState } from 'react';
import { getCharacters } from '../../entities/api/api.ts';
import type { CharacterType } from './types.ts';

type RequestError = {
  page: number;
  message: string;
};

export const useCharacters = (page: number, isValidPage: boolean) => {
  const [charactersData, setCharactersData] = useState<CharacterType[]>([]);
  const [requestError, setRequestError] = useState<RequestError | null>(null);

  useEffect(() => {
    if (!isValidPage) return;

    let ignore = false;

    async function loadCharacters() {
      try {
        const characters = await getCharacters(page);

        if (!ignore) {
          setCharactersData(characters);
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

  return { charactersData, error };
};
