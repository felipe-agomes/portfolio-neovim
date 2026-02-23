import { File } from "./ui/sidebar/file.tsx";
import { Directory } from "./ui/sidebar/directory.tsx";
import { User, Settings, Mail, Briefcase } from "lucide-react";
import { JSX, useState } from "react";
import { SidebarItem } from "./types.ts";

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

export function Test() {
  const [selectedFile, setSelectedFile] = useState<SidebarItem | undefined>(
    undefined,
  );

  const handleFileClick = (file: SidebarItem) => {
    setSelectedFile(file);
  };

  const createDirectoryStructure = (
    item: SidebarItem,
    indent = 0,
  ): JSX.Element => {
    if (item.type === "file") {
      return (
        <File
          key={item.id}
          file={item}
          isSelected={false}
          onClick={() => {}}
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
    <div className="flex flex-col justify-center items-center h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      {createDirectoryStructure(FILE_TREE)}
      {/*
        <>
          <File
            file={{
              id: "about_me",
              name: "about_me.md",
              type: "file",
              icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
            }}
            isSelected={selectedFile?.id === "about_me"}
            onClick={handleFileClick}
          />
          <Directory
            file={{
              id: "projects",
              name: "projects",
              type: "directory",
            }}
          >
            <File
              file={{
                id: "folha",
                name: "folha.js",
                type: "file",
                icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
              }}
              isSelected={selectedFile?.id === "folha"}
              onClick={handleFileClick}
              indent={1}
            />
          </Directory>
        </>
      */}
    </div>
  );
}
