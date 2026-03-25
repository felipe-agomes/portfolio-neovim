import { Navigate, Outlet, useNavigate } from "react-router";
import { Sidebar } from "./Sidebar";
import { Tabline } from "./Tabline";
import { Statusline } from "./Statusline";
import { useState } from "react";
import { Briefcase, Mail, Settings, User } from "lucide-react";
import { findItemById } from "../../lib/fileTreeService";
import type { SidebarItem, TabItem } from "./types";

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
          id: "resume",
          name: "RESUME.md",
          path: "/projects",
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
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<SidebarItem | undefined>();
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

  const handleCloseClick = (tabToClose: TabItem) => {
    setTabs((prevTabs) => prevTabs.filter((t) => t.id !== tabToClose.id));

    if (tabToClose.id === selectedFile?.id) {
      setSelectedFile(undefined);
    }
  };

  const handleTabClick = (tab: TabItem) => {
    const file = findItemById(FILE_TREE, tab.id);

    setSelectedFile(file);

    if (file?.path) navigate(file.path);
  };

  const handleFileClick = (file: SidebarItem) => {
    setSelectedFile(file);
    addTab(file);

    if (file?.path) navigate(file.path);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      <Tabline
        tabs={tabs}
        selectedTabId={selectedFile?.id}
        onTabClick={handleTabClick}
        onCloseClick={handleCloseClick}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          fileTree={FILE_TREE}
          selectedFileId={selectedFile?.id}
          onFileClick={handleFileClick}
        />
        <main className="flex flex-1 relative overflow-hidden bg-[#222436] border-l border-[#12131d]">
          <div className="w-18 text-right pr-4 text-[#3b4261] font-bold text-xs font-mono leading-6">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-[#24283b] scrollbar-track-transparent">
            <div className="w-full h-full px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
      <Statusline item={selectedFile} />
    </div>
  );
}
