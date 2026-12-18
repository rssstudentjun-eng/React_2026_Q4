export type LocationType = {
  name: string;
  url: string;
};
export type OriginType = {
  name: string;
  url: string;
};

export type LiveStatus = 'Alive' | 'Dead' | 'unknown';

export type CharacterType = {
  created: string;
  episode: string[];
  gender: string;
  id: number;
  image: string;
  location: LocationType;
  name: string;
  origin: OriginType;
  species: string;
  status: LiveStatus;
  type: string;
  url: string;
};

export type CharactersResponse = {
  results: CharacterType[];
  info: { pages: number };
};
