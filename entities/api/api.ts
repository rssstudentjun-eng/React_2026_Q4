export const getCharacters = async (page: number) => {
  const res = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}`);
  if (!res.ok) {
    throw new Error(`Couldn't fetch characters: HTTP ${res.status}`);
  }
  const data = await res.json();
  return data.results;
};
