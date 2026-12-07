import { Briefcase, History, Mail, Settings, User } from "lucide-react";
import type { SidebarItem } from "../types/ui";
import { app } from "./app";

export const fileTree: SidebarItem = {
  id: "root",
  name: app.workspaceName,
  type: "directory",
  children: [
    {
      id: "about",
      name: "about_me.md",
      type: "file",
      icon: User,
      iconClassName: "w-4 h-4 text-accent",
    },
    {
      id: "experience",
      name: "experience.md",
      type: "file",
      icon: History,
      iconClassName: "w-4 h-4 text-purple",
    },
    {
      id: "projects",
      name: "projects",
      type: "directory",
      children: [
        {
          id: "resume",
          name: "RESUME.md",
          path: "/projects",
          type: "file",
          icon: Briefcase,
          iconClassName: "w-4 h-4 text-yellow",
        },
      ],
    },
    {
      id: "skills",
      name: "skills.json",
      type: "file",
      icon: Settings,
      iconClassName: "w-4 h-4 text-green",
    },
    {
      id: "contact",
      name: "contact.sh",
      type: "file",
      icon: Mail,
      iconClassName: "w-4 h-4 text-orange",
    },
  ],
};
