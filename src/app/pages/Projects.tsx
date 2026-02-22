import { ExternalLink, Github, Folder } from "lucide-react";

const PROJECTS = [
  {
    name: "Omni-Search",
    lang: "Rust",
    desc: "High-performance search engine indexing millions of records.",
    stars: 124,
    link: "#",
  },
  {
    name: "TUI-Dashboard",
    lang: "React",
    desc: "A terminal-style dashboard for real-time system monitoring.",
    stars: 89,
    link: "#",
  },
  {
    name: "Go-Messenger",
    lang: "Go",
    desc: "Real-time chat server using WebSockets and Redis.",
    stars: 56,
    link: "#",
  },
];

export function Projects() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4 border-b border-[#24283b] pb-4">
        <h1 className="text-2xl font-bold text-[#e0af68]">Projects</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#3b4261] text-[#e0af68]">
          /portfolio/projects
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <div
            key={idx}
            className="bg-[#16161e] border border-[#24283b] p-6 group hover:border-[#7aa2f7] transition-all relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 group-hover:text-[#7aa2f7] transition-opacity">
              <Folder className="w-8 h-8" />
            </div>

            <div className="mb-4">
              <span className="text-xs font-bold text-[#565f89] mb-1 block uppercase tracking-wider">
                {project.lang}
              </span>
              <h3 className="text-xl font-bold text-[#7dcfff] group-hover:text-[#7aa2f7] transition-colors">
                {project.name}
              </h3>
            </div>

            <p className="text-sm text-[#a9b1d6] mb-6 leading-relaxed">
              {project.desc}
            </p>

            <div className="flex items-center gap-4 mt-auto">
              <a
                href={project.link}
                className="flex items-center gap-1 text-xs text-[#565f89] hover:text-[#7aa2f7] font-bold uppercase"
              >
                <Github className="w-3 h-3" /> Source
              </a>
              <a
                href={project.link}
                className="flex items-center gap-1 text-xs text-[#565f89] hover:text-[#7aa2f7] font-bold uppercase"
              >
                <ExternalLink className="w-3 h-3" /> Live
              </a>
              <div className="ml-auto flex items-center gap-1 text-[10px] text-[#565f89]">
                <span>★ {project.stars}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-[#24283b] flex justify-between items-center text-xs text-[#565f89]">
        <span>Showing {PROJECTS.length} results...</span>
        <div className="flex items-center gap-1">
          <span className="p-1 px-2 bg-[#24283b] text-[#a9b1d6]">1</span>
          <span className="p-1 px-2 hover:bg-[#24283b]">2</span>
          <span className="p-1 px-2 hover:bg-[#24283b]">3</span>
        </div>
      </div>
    </div>
  );
}
