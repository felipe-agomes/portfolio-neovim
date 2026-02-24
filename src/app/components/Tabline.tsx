import { useLocation, Link } from "react-router";
import { X, User, Briefcase, Settings, Mail } from "lucide-react";
import { Tab } from "./ui/tabline/tab";
import { SidebarItem } from "./types.ts";

const TABS: SidebarItem[] = [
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
];

export function Tabline() {
  return (
    <div className="flex h-10 bg-[#12131d] border-b border-[#16161e] overflow-x-auto no-scrollbar">
      {TABS.map((tab) => {
        return <Tab key={tab.id} tab={tab} isSelected={false} />;
      })}
    </div>
  );
}
