import type { JSX, KeyboardEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CommandContext, MessageTone } from "../lib/commands";
import { executeCommand, getSuggestions } from "../lib/commands";
import type { SidebarItem } from "../types/ui";

interface CmdlineProps {
  onClose: () => void;
  openFile: (file: SidebarItem) => void;
  closeTab: () => void;
  closeAll: () => void;
  clearBreakpoints: () => void;
}

interface Feedback {
  text: string;
  tone: MessageTone;
}

export function Cmdline({
  onClose,
  openFile,
  closeTab,
  closeAll,
  clearBreakpoints,
}: CmdlineProps): JSX.Element | null {
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<Element | null>(null);

  const suggestions = useMemo(() => getSuggestions(value), [value]);

  useEffect(() => {
    previousFocus.current = document.activeElement;

    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(frame);

      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }

      if (previousFocus.current instanceof HTMLElement) {
        previousFocus.current.focus();
      }
    };
  }, []);

  const context: CommandContext = {
    openFile,
    closeTab,
    closeAll,
    clearBreakpoints,
    message: (text, tone = "info"): void => setFeedback({ text, tone }),
  };

  const close = (): void => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    onClose();
  };

  const run = (line: string): void => {
    const outcome = executeCommand(line, context);

    if (outcome === "close") {
      close();
    }
  };

  const runSelected = (): void => {
    const suggestion = suggestions[selected];

    if (suggestion) {
      run(suggestion.value);
      return;
    }

    run(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();

      if (value.trim().length === 0 && !feedback) {
        close();
        return;
      }

      if (value.trim().length > 0) {
        runSelected();
      }

      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();

      const suggestion = suggestions[selected];

      if (suggestion) {
        setValue(suggestion.value);
        setSelected(0);
      }

      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();

      if (suggestions.length === 0) {
        return;
      }

      const direction = event.key === "ArrowDown" ? 1 : -1;

      setSelected((current) => (current + direction + suggestions.length) % suggestions.length);
    }
  };

  return (
    <>
      <div
        data-testid="cmdline-backdrop"
        className="fixed inset-0 z-40 bg-deep/40 backdrop-blur-[1px]"
        onClick={close}
        aria-hidden="true"
      />

      <div className="fixed inset-x-0 bottom-8 z-50 flex justify-center px-4 pointer-events-none">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cmdline"
          className="pointer-events-auto relative w-full max-w-xl cmdline-enter"
        >
          {suggestions.length > 0 && (
            <ul
              role="listbox"
              aria-label="Sugestões"
              className="absolute bottom-full mb-2 w-full overflow-hidden rounded-lg border border-line bg-panel shadow-2xl"
            >
              {suggestions.map((suggestion, index) => (
                <li key={suggestion.value} role="option" aria-selected={index === selected}>
                  <button
                    type="button"
                    onMouseDown={(event) => {
                      event.preventDefault();
                      run(suggestion.value);
                    }}
                    onMouseEnter={() => setSelected(index)}
                    className={`flex w-full items-center justify-between gap-4 px-3 py-1.5 text-left text-xs ${
                      index === selected ? "bg-hover text-bright" : "text-muted hover:bg-line"
                    }`}
                  >
                    <span>{suggestion.label}</span>
                    <span className="shrink-0 text-[10px] uppercase tracking-wide text-dim">
                      {suggestion.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div
            className={`flex items-center gap-2 rounded-lg border bg-deep px-4 py-2.5 shadow-2xl ${
              feedback?.tone === "error" ? "border-red" : "border-accent-border"
            }`}
          >
            <span aria-hidden="true" className="font-bold text-accent">
              :
            </span>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setSelected(0);
                setFeedback(null);
              }}
              onKeyDown={handleKeyDown}
              aria-label="Linha de comando"
              placeholder="digite um comando..."
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent font-mono text-sm text-fg outline-none placeholder:text-muted"
            />
          </div>

          {feedback && (
            <p
              role="status"
              className={`mt-2 rounded-lg border bg-deep px-3 py-1.5 text-xs shadow-xl ${
                feedback.tone === "error" ? "border-red text-red" : "border-line text-green"
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
