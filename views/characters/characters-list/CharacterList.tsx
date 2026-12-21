import type { CharacterType } from '../../../src/pages/types.ts';
import { CharacterItem } from '../character-item/CharacterItem.tsx';
import s from '../Character.module.scss';

type CharacterListProps = {
  characters: CharacterType[];
};

export const CharacterList = ({ characters }: CharacterListProps) => {
  return (
    <ul className={s.charactersList}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterItem character={character} />
        </li>
      ))}
    </ul>
  );
};
