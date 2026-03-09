import { ChevronDown, ChevronUp } from "lucide-react";
import type { SidebarItem } from "../../types";
import { type JSX, useRef, useState } from "react";

type DirectoryProps = {
  directory: SidebarItem;
  children?: JSX.Element[];
  indent?: number;
};

function Directory({ directory, children, indent = 0 }: DirectoryProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const indentClass = {
    0: "pl-2",
    1: "pl-6",
    2: "pl-10",
    3: "pl-14",
  }[indent];

  const toggleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        type="button"
        onClick={toggleIsOpen}
        className={`flex flex-1 items-center gap-2 py-1 text-sm w-full transition-colors hover:bg-[#2d3f76] text-[#82aaff] ${indentClass}`}
      >
        {isOpen ? (
          <ChevronDown className="w-3 h-3" />
        ) : (
          <ChevronUp className="w-3 h-3" />
        )}
        <span className="truncate font-bold">{directory.name}</span>
      </button>
      <div
        ref={ref}
        className="transition-all duration-200 overflow-hidden"
        style={{ height: isOpen ? "auto" : 0 }}
      >
        {children}
      </div>
    </>
  );
}

export { Directory };
