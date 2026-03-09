import type { TabItem } from "./types";
import { Tab } from "./ui/tabline/Tab";

type TablineProps = {
  tabs: TabItem[];
  selectedTabId?: string;
  onTabClick: (tab: TabItem) => void;
  onCloseClick: (tab: TabItem) => void;
};

export function Tabline({
  tabs,
  selectedTabId,
  onTabClick,
  onCloseClick,
}: TablineProps) {
  return (
    <div className="flex bg-[#12131d] border-b border-[#16161e] overflow-x-auto no-scrollbar">
      {tabs.map((tab) => {
        return (
          <Tab
            key={tab.id}
            tab={tab}
            isSelected={tab.id === selectedTabId}
            onTabClick={onTabClick}
            onCloseClick={onCloseClick}
          />
        );
      })}
    </div>
  );
}
