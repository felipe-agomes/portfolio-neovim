import { File } from "./ui/sidebar/file.tsx";
import { Directory } from "./ui/sidebar/directory.tsx";
import { User } from "lucide-react";
import { useState } from "react";
import { SidebarItem } from "./types.ts";

export function Test() {
  const [selectedFile, setSelectedFile] = useState<SidebarItem | undefined>(
    undefined,
  );

  const handleFileClick = (file: SidebarItem) => {
    setSelectedFile(file);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen w-full bg-[#222436] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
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
    </div>
  );
}
