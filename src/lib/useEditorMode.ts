import { useEffect, useState } from "react";

export type EditorMode = "NORMAL" | "INSERT" | "VISUAL" | "COMMAND";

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

/** Simula o modo do editor conforme foco em campos e seleção de texto. */
export function useEditorMode(): EditorMode {
  const [mode, setMode] = useState<EditorMode>("NORMAL");

  useEffect(() => {
    const handleFocusIn = (event: FocusEvent): void => {
      setMode(isEditableElement(event.target as Element | null) ? "INSERT" : "NORMAL");
    };

    const handleFocusOut = (event: FocusEvent): void => {
      setMode(isEditableElement(event.relatedTarget as Element | null) ? "INSERT" : "NORMAL");
    };

    const syncSelection = (): void => setMode(normalOrVisual());

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMode(normalOrVisual());
      }
    };

    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("focusout", handleFocusOut);
    document.addEventListener("selectionchange", syncSelection);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      document.removeEventListener("selectionchange", syncSelection);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return mode;
}
