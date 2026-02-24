import { useState } from "react";
import { SidebarItem } from "../../types.ts";
import { X } from "lucide-react";

type TabProps = {
  tab: SidebarItem;
  isSelected: boolean;
};

function Tab({ tab, isSelected }: TabProps) {
  return (
    <button
      type="button"
      className={`flex items-center gap-2 px-4 py-1 text-xs border-r border-[#12131d] min-w-[120px] transition-colors ${
        isSelected
          ? "bg-[#222436] text-[#c8d3f5] italic font-bold border-b-2 border-b-[#7ca1f2]"
          : "bg-[#191b28] text-[#636da6]"
      }`}
    >
      <span>{tab.icon}</span>
      <span className="truncate">{tab.name}</span>
      {isSelected && (
        <X className="w-3 h-3 ml-auto text-[#636da6] hover:text-[#f7768e]" />
      )}
    </button>
  );
}

export { Tab };
