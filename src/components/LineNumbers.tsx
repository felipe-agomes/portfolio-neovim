import type { JSX } from "react";
import { useEffect, useState } from "react";
import { isEditableElement } from "../lib/useEditorMode";

interface LineNumbersProps {
  count: number;
  active: ReadonlySet<number>;
  onToggle: (line: number) => void;
}

export function LineNumbers({ count, active, onToggle }: LineNumbersProps): JSX.Element {
  const lines = Array.from({ length: count }, (_, index) => index + 1);
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (
        event.key.toLowerCase() !== "b" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat ||
        hoveredLine === null ||
        isEditableElement(event.target as Element | null)
      ) {
        return;
      }

      onToggle(hoveredLine);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hoveredLine, onToggle]);

  return (
    <div
      className="w-18 shrink-0 bg-surface font-mono text-xs font-bold leading-6"
      onMouseLeave={() => setHoveredLine(null)}
    >
      {lines.map((line) => {
        const marked = active.has(line);
        const label =
          hoveredLine === null || line === hoveredLine ? line : Math.abs(line - hoveredLine);

        return (
          <button
            key={line}
            type="button"
            tabIndex={-1}
            aria-pressed={marked}
            aria-label={`Alternar breakpoint na linha ${line}`}
            onClick={() => onToggle(line)}
            onMouseEnter={() => setHoveredLine(line)}
            className={`group relative flex h-6 w-full items-center justify-end pr-4 transition-colors ${
              marked ? "text-bright" : "text-overlay hover:text-bright"
            } hover:bg-line/60`}
          >
            <span
              aria-hidden="true"
              className={`absolute left-2 h-2 w-2 rounded-full transition-all duration-150 ${
                marked
                  ? "scale-100 bg-red"
                  : "scale-50 border border-overlay opacity-0 group-hover:scale-100 group-hover:opacity-100"
              }`}
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}
