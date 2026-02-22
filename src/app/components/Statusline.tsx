import { useLocation } from "react-router";
import {
  GitBranch,
  Settings,
  Terminal,
  Hash,
} from "lucide-react";

export function Statusline() {
  const location = useLocation();

  const getFileName = () => {
    switch (location.pathname) {
      case "/":
        return "about_me.md";
      case "/projects":
        return "portfolio.js";
      case "/skills":
        return "skills.json";
      case "/contact":
        return "contact.sh";
      default:
        return "unknown";
    }
  };

  const getFileType = () => {
    switch (location.pathname) {
      case "/":
        return "markdown";
      case "/projects":
        return "javascript";
      case "/skills":
        return "json";
      case "/contact":
        return "shell";
      default:
        return "text";
    }
  };

  return (
    <div className="h-6 bg-[#16161e] border-t border-[#16161e] flex items-center text-[10px] font-bold text-[#a9b1d6] select-none">
      <div className="bg-[#7aa2f7] text-[#16161e] px-3 h-full flex items-center uppercase tracking-tighter">
        NORMAL
      </div>

      <div className="bg-[#3b4261] text-[#7aa2f7] px-3 h-full flex items-center gap-2">
        <GitBranch className="w-3 h-3" />
        <span>main</span>
      </div>

      <div className="bg-[#24283b] text-[#565f89] px-4 h-full flex items-center flex-1 truncate">
        <span>~/portfolio/{getFileName()}</span>
      </div>

      <div className="bg-[#24283b] text-[#565f89] px-4 h-full flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Hash className="w-3 h-3" />
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-2">
          <Settings className="w-3 h-3" />
          <span className="uppercase">{getFileType()}</span>
        </div>
        <div className="flex items-center gap-1">
          <span>100%</span>
          <span>☰ 10:24</span>
        </div>
      </div>

      <div className="bg-[#7aa2f7] text-[#16161e] px-4 h-full flex items-center gap-1">
        <Terminal className="w-3 h-3" />
        <span>neovim</span>
      </div>
    </div>
  );
}
