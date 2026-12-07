import type { JSX } from "react";
import { Github, Globe, Hash, Linkedin } from "lucide-react";
import { app } from "../config/app";
import { profile } from "../lib/profile";
import { Directory } from "./Directory";
import { File } from "./File";
import type { SidebarItem } from "../types/ui";

interface SidebarProps {
  fileTree: SidebarItem;
  selectedFileId?: string;
  onFileClick: (file: SidebarItem) => void;
}

const linkIcons: Record<string, JSX.Element> = {
  linkedin: <Linkedin className="w-3 h-3" />,
  github: <Github className="w-3 h-3" />,
  portfolio: <Globe className="w-3 h-3" />,
};

export function Sidebar({ fileTree, selectedFileId, onFileClick }: SidebarProps): JSX.Element {
  const createDirectoryStructure = (item: SidebarItem, indent = 0): JSX.Element => {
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
    }

    return (
      <Directory key={item.id} directory={item} indent={indent}>
        {item.children?.map((child) => createDirectoryStructure(child, indent + 1))}
      </Directory>
    );
  };

  return (
    <div className="w-64 bg-panel border-r-4 border-surface flex flex-col h-full select-none overflow-y-auto">
      <div className="flex items-center justify-between p-2 px-3 text-muted uppercase text-xs font-bold tracking-wider">
        <span>{app.labels.explorer}</span>
      </div>

      <div className="flex-1 py-2">{createDirectoryStructure(fileTree)}</div>

      <div className="p-4 border-t border-line">
        <div className="text-[10px] text-muted font-bold uppercase mb-2">{app.labels.socials}</div>
        <div className="space-y-1">
          {profile.person.links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs text-fg hover:text-accent"
            >
              {linkIcons[link.id] ?? <Hash className="w-3 h-3" />}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
