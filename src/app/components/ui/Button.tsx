type ButtonProps = {
  text: string;
  onClick: () => void;
  className?: string;
  isDisabled?: boolean;
};

export function Button({
  text,
  onClick,
  className,
  isDisabled = false,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${isDisabled ? "bg-[#3b4261] text-[#565f89]" : "bg-[#7aa2f7] text-[#16161e] "} rounded-lg px-3 py-2 text-xs ${className}`}
      onClick={() => {
        if (!isDisabled) onClick();
      }}
    >
      {text}
    </button>
  );
}
