import type { CharacterType } from '../../../src/pages/types.ts';

type CharacterItemProps = {
  character: CharacterType;
};

export const CharacterItem = ({ character }: CharacterItemProps) => {
  return <p>{character.name}</p>;
};
