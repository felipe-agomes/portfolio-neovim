import type { JSX } from "react";
import { Outlet, useNavigate } from "react-router";
import { Suspense, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Tabline } from "./Tabline";
import { Statusline } from "./Statusline";
import { app } from "../config/app";
import { findItemById } from "../lib/tree";
import { fileTree } from "../config/navigation";
import type { EditorItem, SidebarItem } from "../types/ui";

const LINE_NUMBERS = Array.from({ length: app.editorLineCount }, (_, index) => index + 1);

export function Layout(): JSX.Element {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<SidebarItem | undefined>();
  const [tabs, setTabs] = useState<EditorItem[]>([]);

  const addTab = (file: SidebarItem): void => {
    setTabs((prevTabs) => {
      const isTabAlreadyOpen = prevTabs.some((tab) => tab.id === file.id);

      if (isTabAlreadyOpen) {
        return prevTabs;
      }

      return [...prevTabs, file];
    });
  };

  const handleCloseClick = (tabToClose: EditorItem): void => {
    setTabs((prevTabs) => prevTabs.filter((t) => t.id !== tabToClose.id));

    if (tabToClose.id === selectedFile?.id) {
      setSelectedFile(undefined);
    }
  };

  const handleTabClick = (tab: EditorItem): void => {
    const file = findItemById(fileTree, tab.id);

    setSelectedFile(file);

    if (file?.path) void navigate(file.path);
  };

  const handleFileClick = (file: SidebarItem): void => {
    setSelectedFile(file);
    addTab(file);

    if (file.path) void navigate(file.path);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-surface text-fg font-mono select-none relative overflow-hidden">
      <Tabline
        tabs={tabs}
        selectedTabId={selectedFile?.id}
        onTabClick={handleTabClick}
        onCloseClick={handleCloseClick}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          fileTree={fileTree}
          selectedFileId={selectedFile?.id}
          onFileClick={handleFileClick}
        />
        <main className="flex flex-1 relative overflow-hidden bg-surface border-l border-ink">
          <div className="w-18 text-right pr-4 text-overlay font-bold text-xs font-mono leading-6">
            {LINE_NUMBERS.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>

          <div className="flex-1 overflow-auto">
            <div className="w-full h-full px-8">
              <Suspense fallback={<p className="p-8 text-muted">Carregando...</p>}>
                <Outlet />
              </Suspense>
            </div>
          </div>
        </main>
      </div>
      <Statusline item={selectedFile} />
    </div>
  );
}
