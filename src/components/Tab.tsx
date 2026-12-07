import type { JSX } from "react";
import { X } from "lucide-react";
import type { EditorItem } from "../types/ui";
import { ItemIcon } from "./ItemIcon";

interface TabProps {
  tab: EditorItem;
  isSelected: boolean;
  onTabClick: (tab: EditorItem) => void;
  onCloseClick: (tab: EditorItem) => void;
}

export function Tab({ tab, isSelected, onTabClick, onCloseClick }: TabProps): JSX.Element {
  return (
    <div
      role="tab"
      aria-selected={isSelected}
      tabIndex={0}
      onClick={() => onTabClick(tab)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onTabClick(tab);
        }
      }}
      className={`flex items-center gap-2 px-4 py-1 text-xs font-bold border-b-2 border-r border-r-ink min-w-[120px] transition-colors cursor-pointer ${
        isSelected
          ? "bg-surface text-bright border-b-accent-border italic"
          : "bg-tab text-dim border-b-tab"
      }`}
    >
      <ItemIcon icon={tab.icon} />
      <span className="truncate">{tab.name}</span>
      <button
        type="button"
        aria-label={`Fechar ${tab.name}`}
        className="ml-auto text-dim hover:text-red"
        onClick={(event) => {
          event.stopPropagation();
          onCloseClick(tab);
        }}
      >
        <X data-testid="tab-close" className="w-3 h-3" />
      </button>
    </div>
  );
}
