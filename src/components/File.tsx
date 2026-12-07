import type { JSX } from "react";
import type { SidebarItem } from "../types/ui";

interface FileProps {
  file: SidebarItem;
  isSelected: boolean;
  onClick: (file: SidebarItem) => void;
  indent?: number;
}

function File({ file, isSelected, onClick, indent = 0 }: FileProps): JSX.Element {
  const indentClass =
    {
      0: "pl-2",
      1: "pl-6",
      2: "pl-10",
      3: "pl-14",
    }[indent] ?? "pl-2";

  return (
    <button
      type="button"
      onClick={() => onClick(file)}
      className={`flex items-center gap-2 py-1 text-sm w-full transition-colors text-bright hover:bg-hover ${isSelected && "bg-selected"} ${indentClass}`}
    >
      <span className="flex-shrink-0">{file.icon}</span>
      <span className="truncate font-bold">{file.name}</span>
    </button>
  );
}

export { File };
