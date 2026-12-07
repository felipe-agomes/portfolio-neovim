import type { JSX } from "react";
import { indentClass } from "../lib/indent";
import type { SidebarItem } from "../types/ui";
import { ItemIcon } from "./ItemIcon";

interface FileProps {
  file: SidebarItem;
  isSelected: boolean;
  onClick: (file: SidebarItem) => void;
  indent?: number;
}

export function File({ file, isSelected, onClick, indent = 0 }: FileProps): JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onClick(file)}
      className={`flex items-center gap-2 py-1 text-sm w-full transition-colors text-bright hover:bg-hover ${isSelected && "bg-selected"} ${indentClass(indent)}`}
    >
      <span className="flex-shrink-0">
        <ItemIcon icon={file.icon} className={file.iconClassName} />
      </span>
      <span className="truncate font-bold">{file.name}</span>
    </button>
  );
}
