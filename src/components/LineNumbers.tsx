import type { JSX } from "react";

interface LineNumbersProps {
  count: number;
  active: ReadonlySet<number>;
  currentLine: number;
  onToggle: (line: number) => void;
}

export function LineNumbers({
  count,
  active,
  currentLine,
  onToggle,
}: LineNumbersProps): JSX.Element {
  const lines = Array.from({ length: count }, (_, index) => index + 1);

  return (
    <div className="w-18 shrink-0 bg-surface font-mono text-xs font-bold leading-6">
      {lines.map((line) => {
        const marked = active.has(line);
        const current = line === currentLine;

        return (
          <button
            key={line}
            type="button"
            tabIndex={-1}
            aria-pressed={marked}
            aria-label={`Alternar breakpoint na linha ${line}`}
            onClick={() => onToggle(line)}
            className={`group relative flex h-6 w-full items-center justify-end pr-4 transition-colors ${
              current ? "bg-line/50" : "hover:bg-line/60"
            } ${marked || current ? "text-bright" : "text-overlay hover:text-bright"}`}
          >
            <span
              aria-hidden="true"
              className={`absolute left-2 h-2 w-2 rounded-full transition-all duration-150 ${
                marked
                  ? "scale-100 bg-red"
                  : "scale-50 border border-overlay opacity-0 group-hover:scale-100 group-hover:opacity-100"
              }`}
            />
            {line}
          </button>
        );
      })}
    </div>
  );
}
