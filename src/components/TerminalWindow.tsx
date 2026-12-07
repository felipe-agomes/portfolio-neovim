import type { JSX } from "react";

interface TerminalWindowProps {
  title: string;
  children: JSX.Element | JSX.Element[];
}

export function TerminalWindow({ title, children }: TerminalWindowProps): JSX.Element {
  return (
    <div className="bg-deep border border-line rounded-lg overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between p-2 px-4 bg-line border-b border-line">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red" />
          <div className="w-3 h-3 rounded-full bg-yellow" />
          <div className="w-3 h-3 rounded-full bg-green" />
        </div>
        <span className="text-[10px] text-muted font-bold uppercase tracking-widest">{title}</span>
      </div>

      <div className="p-8 space-y-6">{children}</div>
    </div>
  );
}
