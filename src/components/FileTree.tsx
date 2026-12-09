import type { JSX } from "react";
import { treeContainsId } from "../lib/tree";
import { Directory } from "./Directory";
import { File } from "./File";
import type { SidebarItem } from "../types/ui";

interface FileTreeProps {
  item: SidebarItem;
  selectedFileId?: string;
  onFileClick: (file: SidebarItem) => void;
  indent?: number;
}

export function FileTree({
  item,
  selectedFileId,
  onFileClick,
  indent = 0,
}: FileTreeProps): JSX.Element {
  if (item.type === "file") {
    return (
      <File
        file={item}
        isSelected={selectedFileId === item.id}
        onClick={onFileClick}
        indent={indent}
      />
    );
  }

  return (
    <Directory
      directory={item}
      indent={indent}
      containsSelected={selectedFileId !== undefined && treeContainsId(item, selectedFileId)}
    >
      {item.children?.map((child) => (
        <FileTree
          key={child.id}
          item={child}
          selectedFileId={selectedFileId}
          onFileClick={onFileClick}
          indent={indent + 1}
        />
      ))}
    </Directory>
  );
}
