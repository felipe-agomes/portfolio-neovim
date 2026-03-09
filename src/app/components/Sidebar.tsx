import { File } from "./ui/sidebar/File";
import { Directory } from "./ui/sidebar/Directory";
import type { JSX } from "react";
import { Hash } from "lucide-react";
import type { SidebarItem } from "./types";

type SidebarProps = {
  fileTree: SidebarItem;
  selectedFileId?: string;
  onFileClick: (file: SidebarItem) => void;
};

export function Sidebar({
  fileTree,
  selectedFileId,
  onFileClick,
}: SidebarProps) {
  const createDirectoryStructure = (
    item: SidebarItem,
    indent = 0,
  ): JSX.Element => {
    if (item.type === "file") {
      return (
        <File
          key={item.id}
          file={item}
          isSelected={selectedFileId === item.id}
          onClick={() => onFileClick(item)}
          indent={indent}
        />
      );
    } else {
      return (
        <Directory key={item.id} directory={item} indent={indent}>
          {item.children?.map((child) =>
            createDirectoryStructure(child, indent + 1),
          )}
        </Directory>
      );
    }
  };

  return (
    <div className="w-64 bg-[#1e2030] border-r-4 border-[#222436] flex flex-col h-full select-none overflow-y-auto">
      <div className="flex items-center justify-between p-2 px-3 text-[#565f89] uppercase text-xs font-bold tracking-wider">
        <span>Explorer</span>
      </div>

      <div className="flex-1 py-2">{createDirectoryStructure(fileTree)}</div>

      <div className="p-4 border-t border-[#24283b]">
        <div className="text-[10px] text-[#565f89] font-bold uppercase mb-2">
          Socials
        </div>
        <div className="space-y-1">
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> github/dev
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> twitter/dev
          </a>
        </div>
      </div>
    </div>
  );
}
