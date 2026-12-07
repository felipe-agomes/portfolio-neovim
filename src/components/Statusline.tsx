import type { JSX } from "react";
import { GitBranch, Hash, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { app } from "../config/app";
import { env } from "../config/env";
import type { StatuslineItem } from "../types/ui";

interface StatuslineProps {
  item?: StatuslineItem;
}

export function Statusline({ item }: StatuslineProps): JSX.Element {
  const ext = item?.name.match(/\.([^.]+)$/)?.[1]?.toLowerCase();
  const filetype = app.filetypes[ext ?? ""] ?? app.statusline.defaultFiletype;

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = currentTime.getHours().toString().padStart(2, "0");
  const minutes = currentTime.getMinutes().toString().padStart(2, "0");
  const dateStr = `${hours}:${minutes}`;

  return (
    <div className="w-full bg-panel h-6 flex items-center text-sm font-bold text-fg">
      <div className="bg-accent-soft text-deep px-3 h-full flex items-center uppercase tracking-tighter">
        {app.statusline.mode}
      </div>

      <div className="bg-overlay text-accent px-3 h-full flex items-center gap-2">
        <GitBranch className="w-3 h-3" />
        <span>{env.gitBranch}</span>
      </div>

      <div className="text-muted px-4 h-full flex items-center flex-1 truncate">
        <span>{item?.name}</span>
      </div>

      <div className="text-muted px-4 h-full flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Hash className="w-3 h-3" />
          <span>{app.statusline.encoding}</span>
        </div>
        <div className="flex items-center gap-2">
          {item?.icon}
          <span className="uppercase">{filetype}</span>
        </div>
        <div className="flex items-center gap-1">
          <span>{app.statusline.zoom} </span>
          <span>{dateStr}</span>
        </div>
      </div>

      <div className="bg-accent text-deep px-4 h-full flex items-center gap-1">
        <Terminal className="w-3 h-3" />
        <span>{app.statusline.shell}</span>
      </div>
    </div>
  );
}
