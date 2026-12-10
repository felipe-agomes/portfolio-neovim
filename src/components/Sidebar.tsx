import type { JSX } from "react";
import { Hash } from "lucide-react";
import { app } from "../config/app";
import { socialIcons } from "../config/socials";
import { profile } from "../lib/profile";
import { FileTree } from "./FileTree";
import type { SidebarItem } from "../types/ui";

interface SidebarProps {
  fileTree: SidebarItem;
  selectedFileId?: string;
  onFileClick: (file: SidebarItem) => void;
}

export function Sidebar({ fileTree, selectedFileId, onFileClick }: SidebarProps): JSX.Element {
  return (
    <div
      data-testid="sidebar"
      className="w-64 bg-panel border-r-4 border-surface flex flex-col h-full select-none overflow-y-auto vim-scrollbar"
    >
      <div className="flex items-center justify-between p-2 px-3 text-muted uppercase text-xs font-bold tracking-wider">
        <span>{app.labels.explorer}</span>
      </div>

      <div className="flex-1 py-2">
        <FileTree item={fileTree} selectedFileId={selectedFileId} onFileClick={onFileClick} />
      </div>

      <div className="p-4 border-t border-line">
        <div className="text-[10px] text-muted font-bold uppercase mb-2">{app.labels.socials}</div>
        <div className="space-y-1">
          {profile.person.links.map((link) => {
            const Icon = socialIcons[link.id] ?? Hash;

            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="flex items-center gap-2 text-xs text-fg hover:text-accent"
              >
                <Icon className="w-3 h-3" />
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
