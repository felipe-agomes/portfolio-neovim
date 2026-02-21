import { Outlet, useLocation } from "react-router";
import { Sidebar } from "./Sidebar";
import { Tabline } from "./Tabline";
import { Statusline } from "./Statusline";

export function Layout() {
  const location = useLocation();
  
  return (
    <div className="flex flex-col h-screen w-full bg-[#1a1b26] text-[#a9b1d6] font-mono select-none relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%] z-50 opacity-20"></div>
      <Tabline />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden relative bg-[#1a1b26] border-l border-[#16161e] flex">
          {/* Line Numbers Column */}
          <div className="w-12 bg-[#1a1b26] border-r border-[#16161e] py-8 text-right pr-4 text-[#565f89] select-none text-xs font-mono leading-6 opacity-40">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          <div className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-[#24283b] scrollbar-track-transparent">
            <div className="p-8 max-w-5xl mx-auto min-h-full">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
      <Statusline />
    </div>
  );
}
