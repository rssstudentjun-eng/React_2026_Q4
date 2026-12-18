import type { CharacterType } from '../../../src/pages/types.ts';
import { CharacterItem } from '../character-item/CharacterItem.tsx';

type CharacterListProps = {
  characters: CharacterType[];
};

export const CharacterList = ({ characters }: CharacterListProps) => {
  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterItem character={character} />
        </li>
      ))}
    </ul>
  );
};
