import s from './Input.module.scss';

type InputProps = {
  id: string;
  value: string;
  changeValue: (value: string) => void;
  onClose?: () => void;
};

export function Input({ id, value, changeValue, onClose }: InputProps) {
  return (
    <input
      className={s.input}
      id={id}
      value={value}
      placeholder="Search city..."
      onChange={(event) => changeValue(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          onClose?.();
        }
      }}
    />
  );
}
