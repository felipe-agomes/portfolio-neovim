import { useEffect, useRef, useState } from "react";

export type EditorMode = "NORMAL" | "INSERT" | "VISUAL" | "COMMAND";

const COMMAND_TIMEOUT = 2_000;

const EDITABLE_TAGS = ["INPUT", "TEXTAREA", "SELECT"];

export function isEditableElement(element: Element | null): boolean {
  return (
    element instanceof HTMLElement &&
    (element.isContentEditable || EDITABLE_TAGS.includes(element.tagName))
  );
}

function normalOrInsert(): EditorMode {
  return isEditableElement(document.activeElement) ? "INSERT" : "NORMAL";
}

function normalOrVisual(): EditorMode {
  const selection = document.getSelection()?.toString().trim() ?? "";

  return selection.length > 0 ? "VISUAL" : normalOrInsert();
}

/** Simula o modo do editor conforme foco em campos, seleção de texto e `:`. */
export function useEditorMode(): EditorMode {
  const [mode, setMode] = useState<EditorMode>("NORMAL");
  const commandTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const clearCommandTimer = (): void => {
      if (commandTimer.current !== undefined) {
        window.clearTimeout(commandTimer.current);
        commandTimer.current = undefined;
      }
    };

    const syncFocus = (): void => {
      clearCommandTimer();
      setMode(normalOrInsert());
    };

    const syncSelection = (): void => {
      if (commandTimer.current !== undefined) {
        return;
      }

      setMode(normalOrVisual());
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        clearCommandTimer();
        setMode(normalOrVisual());
        return;
      }

      if (event.key === ":" && !isEditableElement(event.target as Element | null)) {
        clearCommandTimer();
        setMode("COMMAND");
        commandTimer.current = window.setTimeout(() => {
          setMode(normalOrVisual());
          commandTimer.current = undefined;
        }, COMMAND_TIMEOUT);
      }
    };

    document.addEventListener("focusin", syncFocus);
    document.addEventListener("focusout", syncFocus);
    document.addEventListener("selectionchange", syncSelection);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearCommandTimer();
      document.removeEventListener("focusin", syncFocus);
      document.removeEventListener("focusout", syncFocus);
      document.removeEventListener("selectionchange", syncSelection);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return mode;
}
