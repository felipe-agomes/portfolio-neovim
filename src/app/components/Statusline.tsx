import { GitBranch, Settings, Terminal, Hash } from "lucide-react";
import { tmp } from "../../lib/tmp";
import { useEffect, useState } from "react";
import { StatuslineItem } from "./types";

type StatuslineProps = {
  item?: StatuslineItem;
};

export function Statusline({ item }: StatuslineProps) {
  const ext = item?.name?.match(/\.([^.]+)$/)?.[1].toLowerCase();
  const filetype = {
    md: "markdown",
    json: "json",
    sh: "shell",
    default: "projeto",
  }[ext ?? "default"];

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
    <div className="w-full bg-[#1e2030] h-6 flex items-center text-sm font-bold text-[#a9b1d6]">
      <div className="bg-[#82aaff] text-[#16161e] px-3 h-full flex items-center uppercase tracking-tighter">
        NORMAL
      </div>

      <div className="bg-[#3b4261] text-[#7aa2f7] px-3 h-full flex items-center gap-2">
        <GitBranch className="w-3 h-3" />
        <span>main</span>
      </div>

      <div className="text-[#565f89] px-4 h-full flex items-center flex-1 truncate">
        <span>{item?.name}</span>
      </div>

      <div className="text-[#565f89] px-4 h-full flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Hash className="w-3 h-3" />
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-2">
          {item?.icon}
          <span className="uppercase">{filetype}</span>
        </div>
        <div className="flex items-center gap-1">
          <span>100% ☰ </span>
          <span>{dateStr}</span>
        </div>
      </div>

      <div className="bg-[#7aa2f7] text-[#16161e] px-4 h-full flex items-center gap-1">
        <Terminal className="w-3 h-3" />
        <span>neovim</span>
      </div>
    </div>
  );
}
