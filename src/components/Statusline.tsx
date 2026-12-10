import type { JSX } from "react";
import { useEffect, useState } from "react";
import { CircleCheck, GitBranch, Hash, Terminal, TriangleAlert } from "lucide-react";
import { app } from "../config/app";
import { env } from "../config/env";
import type { EditorMode } from "../lib/useEditorMode";
import { useEditorMode } from "../lib/useEditorMode";
import { useClock } from "../lib/useClock";
import type { EditorItem } from "../types/ui";
import { ItemIcon } from "./ItemIcon";

interface Viewport {
  percent: number;
  line: number;
}

interface StatuslineProps {
  item?: EditorItem;
  path?: string;
  viewport?: Viewport;
  modeOverride?: EditorMode;
}

const MODE_STYLES: Record<EditorMode, string> = {
  NORMAL: "bg-accent-soft text-deep",
  INSERT: "bg-green text-deep",
  VISUAL: "bg-purple text-deep",
  COMMAND: "bg-orange text-deep",
};

export function Statusline({ item, path, viewport, modeOverride }: StatuslineProps): JSX.Element {
  const ext = item?.name.match(/\.([^.]+)$/)?.[1]?.toLowerCase();
  const filetype = app.filetypes[ext ?? ""] ?? app.statusline.defaultFiletype;
  const detectedMode = useEditorMode();
  const mode = modeOverride ?? detectedMode;
  const [copied, setCopied] = useState(false);

  const currentTime = useClock();

  const hours = currentTime.getHours().toString().padStart(2, "0");
  const minutes = currentTime.getMinutes().toString().padStart(2, "0");
  const dateStr = `${hours}:${minutes}`;

  const filePath = path ?? item?.name ?? "";
  const percent = viewport?.percent ?? 100;
  const line = viewport?.line ?? 1;

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timer = window.setTimeout(() => setCopied(false), 1_500);

    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopy = (): void => {
    if (!filePath) {
      return;
    }

    try {
      void navigator.clipboard.writeText(filePath).catch(() => undefined);
    } catch {
      // clipboard indisponível (http ou navegador antigo)
    }

    setCopied(true);
  };

  return (
    <div
      data-testid="statusline"
      className="w-full bg-panel h-6 flex items-center text-sm font-bold text-fg"
    >
      <div
        data-testid="status-mode"
        className={`px-3 h-full flex items-center uppercase tracking-tighter ${MODE_STYLES[mode]}`}
      >
        {mode}
      </div>

      <a
        href={app.links.repo}
        target="_blank"
        rel="noreferrer"
        title="Abrir o repositório no GitHub"
        className="bg-overlay text-accent px-3 h-full flex items-center gap-2 hover:bg-selected transition-colors"
      >
        <GitBranch className="w-3 h-3" aria-hidden="true" />
        <span>{env.gitBranch}</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        title="Copiar o caminho do arquivo"
        aria-label={`Copiar caminho ${filePath}`}
        className="text-muted pl-4 pr-2 h-full flex-1 min-w-0 flex items-center text-left hover:text-fg transition-colors"
      >
        <span className="truncate">{filePath}</span>
        {copied && <span className="ml-2 text-green">copiado!</span>}
      </button>

      <div className="hidden lg:flex text-muted px-4 h-full items-center gap-3">
        <span className="flex items-center gap-1 text-green">
          <CircleCheck className="w-3 h-3" aria-hidden="true" />
          {app.statusline.diagnostics.errors}
        </span>
        <span className="flex items-center gap-1 text-yellow">
          <TriangleAlert className="w-3 h-3" aria-hidden="true" />
          {app.statusline.diagnostics.warnings}
        </span>
      </div>

      <div className="hidden sm:flex text-muted px-4 h-full items-center gap-2">
        <Hash className="w-3 h-3" aria-hidden="true" />
        <span>{app.statusline.encoding}</span>
      </div>

      <div className="hidden md:flex text-muted px-4 h-full items-center gap-2">
        <ItemIcon icon={item?.icon} className="w-3 h-3" />
        <span className="uppercase">{filetype}</span>
      </div>

      <div className="hidden lg:flex text-muted px-4 h-full items-center">
        <span>Ln {line}, Col 1</span>
      </div>

      <div className="text-muted px-4 h-full flex items-center gap-2">
        <span data-testid="status-percent">{percent}%</span>
        <span aria-hidden="true">☰</span>
        <span>{dateStr}</span>
      </div>

      <a
        href={app.links.neovim}
        target="_blank"
        rel="noreferrer"
        title="Abrir o site do Neovim"
        className="bg-accent text-deep px-4 h-full flex items-center gap-1 hover:bg-accent-soft transition-colors"
      >
        <Terminal className="w-3 h-3" aria-hidden="true" />
        <span>{app.statusline.shell}</span>
      </a>
    </div>
  );
}
