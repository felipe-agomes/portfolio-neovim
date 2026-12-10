import type { JSX } from "react";
import { Suspense, useCallback, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { app } from "../config/app";
import { env } from "../config/env";
import { fileTree } from "../config/navigation";
import { paths } from "../config/paths";
import { findItemById, findItemByPath } from "../lib/tree";
import type { EditorItem, SidebarItem } from "../types/ui";
import { Sidebar } from "./Sidebar";
import { Statusline } from "./Statusline";
import { Tabline } from "./Tabline";

const LINE_NUMBERS = Array.from({ length: app.editorLineCount }, (_, index) => index + 1);

export function Layout(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedFile = findItemByPath(fileTree, location.pathname);
  const [tabs, setTabs] = useState<EditorItem[]>(() => {
    const current = findItemByPath(fileTree, location.pathname);

    return current ? [current] : [];
  });

  useEffect(() => {
    const fileName = selectedFile?.name ?? "404";

    document.title = `${fileName} — ${env.appTitle}`;
  }, [selectedFile]);

  const addTab = useCallback((file: SidebarItem): void => {
    setTabs((prevTabs) =>
      prevTabs.some((tab) => tab.id === file.id) ? prevTabs : [...prevTabs, file],
    );
  }, []);

  const handleCloseClick = (tabToClose: EditorItem): void => {
    setTabs((prevTabs) => prevTabs.filter((tab) => tab.id !== tabToClose.id));

    if (tabToClose.id === selectedFile?.id) {
      void navigate(paths.about);
    }
  };

  const handleTabClick = (tab: EditorItem): void => {
    const file = findItemById(fileTree, tab.id);

    if (file?.path) {
      void navigate(file.path);
    }
  };

  const handleFileClick = (file: SidebarItem): void => {
    addTab(file);

    if (file.path) {
      void navigate(file.path);
    }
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
