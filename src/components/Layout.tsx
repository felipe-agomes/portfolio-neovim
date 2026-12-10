import type { JSX } from "react";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { app } from "../config/app";
import { env } from "../config/env";
import { fileTree } from "../config/navigation";
import { paths } from "../config/paths";
import { findItemById, findItemByPath, findItemTrail } from "../lib/tree";
import { readTabIds, writeTabIds } from "../lib/tabStorage";
import { useBreakpoints } from "../lib/useBreakpoints";
import { isEditableElement } from "../lib/useEditorMode";
import type { EditorItem, SidebarItem } from "../types/ui";
import { Cmdline } from "./Cmdline";
import { LineNumbers } from "./LineNumbers";
import { Sidebar } from "./Sidebar";
import { Statusline } from "./Statusline";
import { Tabline } from "./Tabline";

export function Layout(): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedFile = findItemByPath(fileTree, location.pathname);
  const [tabs, setTabs] = useState<EditorItem[]>(() => {
    const current = findItemByPath(fileTree, location.pathname);
    const stored = readTabIds()
      .map((id) => findItemById(fileTree, id))
      .filter((item): item is SidebarItem => item?.type === "file");

    if (current && !stored.some((tab) => tab.id === current.id)) {
      return [...stored, current];
    }

    return stored;
  });
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ percent: 100, line: 1 });
  const [commandOpen, setCommandOpen] = useState(false);
  const {
    active: breakpoints,
    toggle: toggleBreakpoint,
    clear: clearBreakpoints,
  } = useBreakpoints(location.pathname);

  useEffect(() => {
    const fileName = selectedFile?.name ?? "404";

    document.title = `${fileName} — ${env.appTitle}`;
  }, [selectedFile]);

  useEffect(() => {
    writeTabIds(tabs.map((tab) => tab.id));
  }, [tabs]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== ":" || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      if (isEditableElement(event.target as Element | null)) {
        return;
      }

      event.preventDefault();
      setCommandOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const updateViewport = useCallback((): void => {
    const element = scrollRef.current;

    if (!element) {
      return;
    }

    const maxScroll = element.scrollHeight - element.clientHeight;
    const percent = maxScroll > 0 ? Math.round((element.scrollTop / maxScroll) * 100) : 100;
    const line = Math.floor(element.scrollTop / 24) + 1;

    setViewport({ percent, line });
  }, []);

  useEffect(() => {
    const element = scrollRef.current;

    if (element) {
      element.scrollTop = 0;
    }

    updateViewport();

    const content = contentRef.current;
    const observer =
      typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(updateViewport);

    if (content) {
      observer?.observe(content);
    }

    return () => observer?.disconnect();
  }, [location.pathname, updateViewport]);

  const trail = selectedFile ? findItemTrail(fileTree, selectedFile.id) : [];
  const displayPath = selectedFile
    ? [app.projectPath, ...trail.slice(1)].join("/")
    : location.pathname;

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

  const handleCloseCurrent = (): void => {
    if (selectedFile) {
      handleCloseClick(selectedFile);
    }
  };

  const handleCloseAll = (): void => {
    const about = findItemById(fileTree, "about");

    setTabs(about ? [about] : []);
    void navigate(paths.about);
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
          <LineNumbers
            count={app.editorLineCount}
            active={breakpoints}
            onToggle={toggleBreakpoint}
          />

          <div
            ref={scrollRef}
            data-testid="editor-scroll"
            className="flex-1 overflow-auto vim-scrollbar"
            onScroll={updateViewport}
          >
            <div ref={contentRef} className="w-full h-full px-8">
              <Suspense fallback={<p className="p-8 text-muted">Carregando...</p>}>
                <Outlet />
              </Suspense>
            </div>
          </div>
        </main>
      </div>
      <Statusline
        item={selectedFile}
        path={displayPath}
        viewport={viewport}
        modeOverride={commandOpen ? "COMMAND" : undefined}
      />

      {commandOpen && (
        <Cmdline
          onClose={() => setCommandOpen(false)}
          openFile={handleFileClick}
          closeTab={handleCloseCurrent}
          closeAll={handleCloseAll}
          clearBreakpoints={clearBreakpoints}
        />
      )}
    </div>
  );
}
