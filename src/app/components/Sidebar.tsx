import { File } from "./ui/sidebar/file.tsx";
import { Directory } from "./ui/sidebar/directory.tsx";
import { JSX, useState } from "react";
import { SidebarItem } from "./types.ts";
import { useLocation } from "react-router";
import { Hash, Mail, User, Briefcase, Settings } from "lucide-react";

const FILE_TREE: SidebarItem = {
  id: "root",
  name: "portifolio",
  type: "directory",
  children: [
    {
      id: "about",
      name: "about_me.md",
      type: "file",
      icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
    },
    {
      id: "projects",
      name: "projects",
      type: "directory",
      children: [
        {
          id: "project1",
          name: "project1.js",
          icon: <Briefcase className="w-4 h-4 text-[#e0af68]" />,
          type: "file",
        },
      ],
    },
    {
      id: "skills",
      name: "skills.json",
      type: "file",
      icon: <Settings className="w-4 h-4 text-[#9ece6a]" />,
    },
    {
      id: "contact",
      name: "contact.sh",
      type: "file",
      icon: <Mail className="w-4 h-4 text-[#ff9e64]" />,
    },
  ],
};

export function Sidebar() {
  const [selected, setSelected] = useState<SidebarItem | undefined>();

  const createDirectoryStructure = (
    item: SidebarItem,
    indent = 0,
  ): JSX.Element => {
    if (item.type === "file") {
      return (
        <File
          key={item.id}
          file={item}
          isSelected={selected?.id == item.id}
          onClick={setSelected}
          indent={indent}
        />
      );
    } else {
      return (
        <Directory key={item.id} directory={item} indent={indent}>
          {item.children?.map((child) =>
            createDirectoryStructure(child, indent + 1),
          )}
        </Directory>
      );
    }
  };

  return (
    <div className="w-64 bg-[#1e2030] border-r border-[#16161e] flex flex-col h-full select-none overflow-y-auto">
      <div className="flex items-center justify-between p-2 px-3 text-[#565f89] uppercase text-xs font-bold tracking-wider">
        <span>Explorer</span>
      </div>

      <div className="flex-1 py-2">{createDirectoryStructure(FILE_TREE)}</div>

      <div className="p-4 border-t border-[#24283b]">
        <div className="text-[10px] text-[#565f89] font-bold uppercase mb-2">
          Socials
        </div>
        <div className="space-y-1">
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> github/dev
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> twitter/dev
          </a>
        </div>
      </div>
    </div>
  );
}
