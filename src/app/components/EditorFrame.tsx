import React from "react";

interface EditorFrameProps {
  children: React.ReactNode;
  fileName: string;
  language?: string;
}

export function EditorFrame({ children, fileName, language }: EditorFrameProps) {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-[#24283b] scrollbar-track-transparent">
        <div className="flex min-h-full">
          {/* Line numbers column */}
          <div className="w-12 bg-[#1a1b26] border-r border-[#16161e] py-4 text-right pr-4 text-[#565f89] select-none text-xs font-mono leading-6">
            {Array.from({ length: 50 }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          
          {/* Content area */}
          <div className="flex-1 p-6 relative">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none uppercase font-bold text-6xl text-[#7aa2f7]">
              {language || "text"}
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
