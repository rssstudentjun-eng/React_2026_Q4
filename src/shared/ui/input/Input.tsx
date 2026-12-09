import { type InputHTMLAttributes, type ReactNode, type KeyboardEvent } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  onClose?: () => void;
  changeValue: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
  value: string;
};

export const Input = ({ onClose, onKeyDown, value, changeValue }: InputProps) => {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClose?.();
      return;
    }

    onKeyDown?.(e);

    if (e.key === 'Enter' && !e.defaultPrevented) {
      changeValue(value);
    }
  };

  return (
    <div>
      <input
        value={value}
        placeholder="Search city..."
        onChange={(e) => {
          changeValue(e.target.value);
        }}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
