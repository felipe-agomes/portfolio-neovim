import { ChevronDown, ChevronUp } from "lucide-react";
import { indentClass } from "../lib/indent";
import type { SidebarItem } from "../types/ui";
import { type JSX, useState } from "react";

interface DirectoryProps {
  directory: SidebarItem;
  children?: JSX.Element[];
  indent?: number;
}

export function Directory({ directory, children, indent = 0 }: DirectoryProps): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleIsOpen = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={toggleIsOpen}
        className={`flex flex-1 items-center gap-2 py-1 text-sm w-full transition-colors hover:bg-hover text-accent-soft ${indentClass(indent)}`}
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
