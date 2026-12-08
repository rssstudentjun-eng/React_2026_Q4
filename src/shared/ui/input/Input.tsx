import { Button } from '../button/Button.tsx';
import s from './Input.module.scss';
import type { InputHTMLAttributes, ReactNode, KeyboardEvent } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  enterVal?: (val: string) => void;
  onChangeVal?: (value: string) => void;
  onClose?: () => void;
};

export const Input = ({ icon, enterVal, onChangeVal, value, onClose, onKeyDown }: InputProps) => {
  const submitValue = () => {
    console.log('submit value ', value);
    enterVal?.(String(value));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClose?.();
      return;
    }

    onKeyDown?.(e);

    if (e.key === 'Enter' && !e.defaultPrevented) {
      submitValue();
    }
  };

  return (
    <div>
      <Button aria-label="Search" className={s.iconInput} onClick={submitValue}>
        {icon ? <span>{icon}</span> : null}
      </Button>
      <input
        value={value}
        placeholder="Search city..."
        onChange={(e) => onChangeVal?.(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
