import { Briefcase, Mail, Settings, User } from "lucide-react";
import type { SidebarItem } from "../components/types";

export const fileTree: SidebarItem = {
  id: "root",
  name: "portifolio",
  type: "directory",
  children: [
    {
      id: "about",
      name: "about_me.md",
      type: "file",
      icon: <User className="w-4 h-4 text-accent" />,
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
          icon: <Briefcase className="w-4 h-4 text-yellow" />,
          type: "file",
        },
      ],
    },
    {
      id: "skills",
      name: "skills.json",
      type: "file",
      icon: <Settings className="w-4 h-4 text-green" />,
    },
    {
      id: "contact",
      name: "contact.sh",
      type: "file",
      icon: <Mail className="w-4 h-4 text-orange" />,
    },
  ],
};
