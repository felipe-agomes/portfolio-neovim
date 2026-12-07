import type { JSX } from "react";

interface SidebarItem {
  id: string;
  name: string;
  type: "file" | "directory";
  path?: string;
  icon?: JSX.Element;
  children?: SidebarItem[];
}

interface TabItem {
  id: string;
  name: string;
  icon?: JSX.Element;
}

interface StatuslineItem {
  id: string;
  name: string;
  icon?: JSX.Element;
}

export type { SidebarItem, TabItem, StatuslineItem };
