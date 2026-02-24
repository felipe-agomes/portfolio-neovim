import { useLocation, Link } from "react-router";
import { X, User, Briefcase, Settings, Mail } from "lucide-react";
import { Tab } from "./ui/tabline/tab";
import { SidebarItem } from "./types.ts";
import { useState } from "react";

export function Tabline() {
  const [selectedTab, setSelectedTab] = useState<SidebarItem | undefined>(
    undefined,
  );
  const [tabs, setTabs] = useState<SidebarItem[]>([
    {
      id: "about",
      name: "about_me.md",
      type: "file",
      icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
    },
    {
      id: "project1",
      name: "project1.js",
      icon: <Briefcase className="w-4 h-4 text-[#e0af68]" />,
      type: "file",
    },
    {
      id: "skills",
      name: "skills.json",
      type: "file",
      icon: <Settings className="w-4 h-4 text-[#9ece6a]" />,
    },
    {
      id: "contact",
      name: "contact.sh",
      type: "file",
      icon: <Mail className="w-4 h-4 text-[#ff9e64]" />,
    },
  ]);

  const handleCloseClick = (tab: SidebarItem) => {
    setTabs(tabs.filter((t) => t.id != tab.id));
  };

  return (
    <div className="flex bg-[#12131d] border-b border-[#16161e] overflow-x-auto no-scrollbar">
      {tabs.map((tab) => {
        return (
          <Tab
            tab={tab}
            isSelected={tab.id === selectedTab?.id}
            onTabClick={setSelectedTab}
            onCloseClick={handleCloseClick}
          />
        );
      })}
    </div>
  );
}
