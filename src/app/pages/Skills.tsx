const SKILLS = {
  languages: ["TypeScript", "JavaScript", "Rust", "Go", "Python", "C++"],
  frontend: ["React", "Next.js", "Tailwind CSS", "Motion", "Redux"],
  backend: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Nginx"],
  tools: ["Neovim", "Git", "Tmux", "Linux", "CI/CD", "Kubernetes"],
  status: "Available for hire",
};

export function Skills() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 border-b border-[#24283b] pb-4">
        <h1 className="text-2xl font-bold text-[#9ece6a]">Skills</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#3b4261] text-[#9ece6a]">
          ~/portfolio/skills.json
        </div>
      </div>

      <div className="bg-[#16161e] border border-[#24283b] rounded-lg p-8 font-mono overflow-auto shadow-2xl">
        <div className="space-y-2">
          <p className="text-[#a9b1d6]">{"{"}</p>

          {Object.entries(SKILLS).map(([key, value], idx) => (
            <div
              key={key}
              className="pl-6 group hover:bg-[#24283b] transition-colors -mx-8 px-8"
            >
              <span className="text-[#7dcfff]">"{key}"</span>:{" "}
              {Array.isArray(value) ? (
                <>
                  <span className="text-[#a9b1d6]">[</span>
                  <div className="pl-6 flex flex-wrap gap-x-4 gap-y-1">
                    {value.map((v, i) => (
                      <span key={i} className="text-[#9ece6a]">
                        "{v}"{i < value.length - 1 ? "," : ""}
                      </span>
                    ))}
                  </div>
                  <span className="text-[#a9b1d6]">]</span>
                  {idx < Object.keys(SKILLS).length - 1 ? "," : ""}
                </>
              ) : (
                <>
                  <span className="text-[#e0af68]">"{value}"</span>
                  {idx < Object.keys(SKILLS).length - 1 ? "," : ""}
                </>
              )}
            </div>
          ))}

          <p className="text-[#a9b1d6]">{"}"}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-8 text-xs text-[#565f89]">
        <div className="w-2 h-2 rounded-full bg-[#9ece6a] animate-pulse" />
        <span>Ready to contribute to your next project...</span>
      </div>
    </div>
  );
}
