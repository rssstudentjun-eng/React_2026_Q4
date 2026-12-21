export const getCharacters = async (page: number, search: string) => {
  const params = new URLSearchParams({ page: String(page) });

  if (search) {
    params.set('name', search);
  }

  const res = await fetch(`https://rickandmortyapi.com/api/character/?${params}`);

  if (!res.ok) {
    throw new Error(`Couldn't fetch characters: HTTP ${res.status}`);
  }
  return await res.json();
};

export const getCharacterById = async (id: string) => {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  if (!res.ok) {
    throw new Error(`Couldn't fetch character: HTTP ${res.status}`);
  }
  return await res.json();
};
