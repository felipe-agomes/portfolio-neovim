import { JSX } from "react";

type SidebarItem = {
  id: string;
  name: string;
  type: "file" | "directory";
  icon?: JSX.Element;
  children?: SidebarItem[];
};

export { SidebarItem };
