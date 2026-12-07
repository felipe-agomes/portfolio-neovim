import { ChevronDown, ChevronUp } from "lucide-react";
import type { SidebarItem } from "../types/ui";
import { type JSX, useState } from "react";

interface DirectoryProps {
  directory: SidebarItem;
  children?: JSX.Element[];
  indent?: number;
}

function Directory({ directory, children, indent = 0 }: DirectoryProps): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const indentClass =
    {
      0: "pl-2",
      1: "pl-6",
      2: "pl-10",
      3: "pl-14",
    }[indent] ?? "pl-2";

  const toggleIsOpen = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        type="button"
        onClick={toggleIsOpen}
        className={`flex flex-1 items-center gap-2 py-1 text-sm w-full transition-colors hover:bg-hover text-accent-soft ${indentClass}`}
      >
        {isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        <span className="truncate font-bold">{directory.name}</span>
      </button>
      <div
        className="transition-all duration-200 overflow-hidden"
        style={{ height: isOpen ? "auto" : 0 }}
      >
        {children}
      </div>
    </>
  );
}

export { Directory };
