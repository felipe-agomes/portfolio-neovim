import { JSX, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SidebarItem } from "../../types.ts";

type DirectoryProps = {
  file: SidebarItem;
  children: JSX.Element;
  indent?: number;
};

function Directory({ file, children, indent = 0 }: DirectoryProps) {
  const indentClass = {
    0: "pl-2",
    1: "pl-6",
    2: "pl-10",
    3: "pl-14",
  }[indent];

  var [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className=" w-full">
      <button
        type="button"
        onClick={toggleIsOpen}
        className={`flex items-center gap-2 py-1 text-sm w-full transition-colors hover:bg-[#2d3f76] text-[#82aaff] ${indentClass}`}
      >
        {isOpen ? (
          <ChevronDown className="w-3 h-3" />
        ) : (
          <ChevronUp className="w-3 h-3" />
        )}
        <span className="truncate font-bold">{file.name}</span>
      </button>
      <div
        className={`transition-all duration-100 overflow-hidden ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
      >
        {children}
      </div>
    </div>
  );
}

export { Directory };
