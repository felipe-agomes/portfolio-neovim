import type { LucideIcon } from "lucide-react";

interface EditorItem {
  id: string;
  name: string;
  icon?: LucideIcon;
  iconClassName?: string;
}

interface SidebarItem extends EditorItem {
  type: "file" | "directory";
  path?: string;
  children?: SidebarItem[];
}

export type { EditorItem, SidebarItem };
