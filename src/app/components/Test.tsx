import { File } from "./ui/sidebar/file.tsx";
import { Directory } from "./ui/sidebar/directory.tsx";
import { User, Settings, Mail, Briefcase } from "lucide-react";
import { JSX, useState } from "react";
import { SidebarItem } from "./types.ts";
import { Tab } from "./ui/tabline/tab.tsx";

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
      id: "project1",
      name: "project1.js",
      icon: <Briefcase className="w-4 h-4 text-[#e0af68]" />,
      type: "file",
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
  const [selectedTab, setSelectedTab] = useState<SidebarItem | undefined>(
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
    <div className="flex justify-center items-center h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      {FILE_TREE.children && (
        <>
          <Tab
            tab={FILE_TREE.children[0]}
            isSelected={FILE_TREE.children[0].id === selectedTab?.id}
            onClick={setSelectedTab}
          />
          <Tab
            tab={FILE_TREE.children[1]}
            isSelected={FILE_TREE.children[1].id === selectedTab?.id}
            onClick={setSelectedTab}
          />
          <Tab
            tab={FILE_TREE.children[2]}
            isSelected={FILE_TREE.children[2].id === selectedTab?.id}
            onClick={setSelectedTab}
          />
          <Tab
            tab={FILE_TREE.children[3]}
            isSelected={FILE_TREE.children[3].id === selectedTab?.id}
            onClick={setSelectedTab}
          />
        </>
      )}
    </div>
  );
}
