import type { JSX } from "react";
interface ButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  isDisabled?: boolean;
}

export function Button({ text, onClick, className, isDisabled = false }: ButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className={`${isDisabled ? "bg-overlay text-muted" : "bg-accent text-deep "} rounded-lg px-3 py-2 text-xs ${className}`}
      onClick={() => {
        if (!isDisabled) onClick();
      }}
    >
      {text}
    </button>
  );
}
