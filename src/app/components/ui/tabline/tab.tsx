import { SidebarItem } from "../../types.ts";
import { X } from "lucide-react";

type TabProps = {
  tab: SidebarItem;
  isSelected: boolean;
  onTabClick: (tab: SidebarItem) => void;
  onCloseClick: (tab: SidebarItem) => void;
};

function Tab({ tab, isSelected, onTabClick, onCloseClick }: TabProps) {
  return (
    <button
      type="button"
      onClick={() => onTabClick(tab)}
      className={`flex items-center gap-2 px-4 py-1 text-xs font-bold border-b-2 border-r border-r-[#12131d] min-w-[120px] transition-colors ${
        isSelected
          ? "bg-[#222436] text-[#c8d3f5] border-b-[#7ca1f2] italic"
          : "bg-[#191b28] text-[#636da6] border-b-[#191b28]"
      }`}
    >
      <span>{tab.icon}</span>
      <span className="truncate">{tab.name}</span>
      <X
        className="w-3 h-3 ml-auto text-[#636da6] hover:text-[#f7768e]"
        onClick={(e) => {
          e.stopPropagation();
          onCloseClick(tab);
        }}
      />
    </button>
  );
}

export { Tab };
