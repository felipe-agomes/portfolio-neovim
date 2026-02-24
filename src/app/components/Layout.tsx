import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Tabline } from "./Tabline";
import { Statusline } from "./Statusline";
import { useState } from "react";
import { SidebarItem, TabItem } from "./types";
import { Briefcase, Mail, Settings, User } from "lucide-react";
import { findItemById } from "../../lib/fileTreeService";

const FILE_TREE: SidebarItem = {
  id: "root",
  name: "portifolio",
  type: "directory",
  children: [
    {
      id: "about",
      name: "about_me.md",
      type: "file",
      icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
    },
    {
      id: "projects",
      name: "projects",
      type: "directory",
      children: [
        {
          id: "project1",
          name: "project1.js",
          icon: <Briefcase className="w-4 h-4 text-[#e0af68]" />,
          type: "file",
        },
      ],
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
  ],
};

export function Layout() {
  const [selectedFile, setSelectedFile] = useState<SidebarItem | undefined>();
  const [selectedTab, setSelectedTab] = useState<TabItem | undefined>(
    undefined,
  );
  const [tabs, setTabs] = useState<TabItem[]>([]);

  const addTab = (file: SidebarItem) => {
    setTabs((prevTabs) => {
      const isTabAlreadyOpen = prevTabs.some((tab) => tab.id === file.id);

      if (isTabAlreadyOpen) {
        return prevTabs;
      }

      return [...prevTabs, file];
    });
  };

  const handleCloseClick = (tab: TabItem) => {
    setTabs(tabs.filter((t) => t.id != tab.id));

    if (tab.id === selectedTab?.id) {
      setSelectedTab(undefined);
    }

    if (tab.id === selectedFile?.id) {
      setSelectedFile(undefined);
    }
  };

  const handleTabClick = (tab: TabItem) => {
    setSelectedTab(tab);
    setSelectedFile(findItemById(FILE_TREE, tab.id));
  };

  const handleFileClick = (file: SidebarItem) => {
    setSelectedFile(file);
    addTab(file);
    setSelectedTab(file);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      <Tabline
        tabs={tabs}
        selectedTab={selectedTab}
        onTabClick={handleTabClick}
        onCloseClick={handleCloseClick}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          fileTree={FILE_TREE}
          selectedFile={selectedFile}
          onFileClick={handleFileClick}
        />
        <main className="flex-1 overflow-hidden relative bg-[#222436] border-l border-[#16161e] flex">
          {/* Line Numbers Column */}
          <div className="w-12 bg-[#222436] border-r border-[#16161e] py-8 text-right pr-4 text-[#565f89] select-none text-xs font-mono leading-6 opacity-40">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-[#24283b] scrollbar-track-transparent">
            <div className="p-8 max-w-5xl mx-auto min-h-full">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
      <Statusline />
    </div>
  );
}
