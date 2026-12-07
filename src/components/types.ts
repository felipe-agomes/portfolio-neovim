import type { JSX } from "react";

type SidebarItem = {
  id: string;
  name: string;
  type: "file" | "directory";
  path?: string;
  icon?: JSX.Element;
  children?: SidebarItem[];
};

type TabItem = {
  id: string;
  name: string;
  icon?: JSX.Element;
};

type StatuslineItem = {
  id: string;
  name: string;
  icon?: JSX.Element;
};

export type { SidebarItem, TabItem, StatuslineItem };
