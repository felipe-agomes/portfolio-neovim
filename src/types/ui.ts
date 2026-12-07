import type { JSX } from "react";

interface EditorItem {
  id: string;
  name: string;
  icon?: JSX.Element;
}

interface SidebarItem extends EditorItem {
  type: "file" | "directory";
  path?: string;
  children?: SidebarItem[];
}

export type { EditorItem, SidebarItem };
