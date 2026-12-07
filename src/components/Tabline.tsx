import type { JSX } from "react";
import type { TabItem } from "../types/ui";
import { Tab } from "./Tab";

interface TablineProps {
  tabs: TabItem[];
  selectedTabId?: string;
  onTabClick: (tab: TabItem) => void;
  onCloseClick: (tab: TabItem) => void;
}

export function Tabline({
  tabs,
  selectedTabId,
  onTabClick,
  onCloseClick,
}: TablineProps): JSX.Element {
  return (
    <div className="flex bg-ink border-b border-deep overflow-x-auto no-scrollbar">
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
