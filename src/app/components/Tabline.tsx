import { TabItem } from "./types";
import { Tab } from "./ui/tabline/tab";

type TablineProps = {
  tabs: TabItem[];
  selectedTab?: TabItem;
  onTabClick: (tab: TabItem) => void;
  onCloseClick: (tab: TabItem) => void;
};

export function Tabline({
  tabs,
  selectedTab,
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
            isSelected={tab.id === selectedTab?.id}
            onTabClick={onTabClick}
            onCloseClick={onCloseClick}
          />
        );
      })}
    </div>
  );
}
