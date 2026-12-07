import type { JSX } from "react";
import type { TabItem } from "../types/ui";
import { X } from "lucide-react";

interface TabProps {
  tab: TabItem;
  isSelected: boolean;
  onTabClick: (tab: TabItem) => void;
  onCloseClick: (tab: TabItem) => void;
}

function Tab({ tab, isSelected, onTabClick, onCloseClick }: TabProps): JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onTabClick(tab)}
      className={`flex items-center gap-2 px-4 py-1 text-xs font-bold border-b-2 border-r border-r-ink min-w-[120px] transition-colors ${
        isSelected
          ? "bg-surface text-bright border-b-accent-border italic"
          : "bg-tab text-dim border-b-tab"
      }`}
    >
      <span>{tab.icon}</span>
      <span className="truncate">{tab.name}</span>
      <X
        data-testid="tab-close"
        className="w-3 h-3 ml-auto text-dim hover:text-red"
        onClick={(e) => {
          e.stopPropagation();
          onCloseClick(tab);
        }}
      />
    </button>
  );
}

export { Tab };
