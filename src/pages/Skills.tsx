import type { JSX } from "react";
import { skills } from "../data/skills";

export function Skills(): JSX.Element {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 border-b border-line pb-4">
        <h1 className="text-2xl font-bold text-green">Skills</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-overlay text-green">
          ~/portfolio/skills.json
        </div>
      </div>

      <div className="bg-deep border border-line rounded-lg p-8 font-mono overflow-auto shadow-2xl">
        <div className="space-y-2">
          <p className="text-fg">{"{"}</p>

          {Object.entries(skills).map(([key, value], idx) => (
            <div key={key} className="pl-6 group hover:bg-line transition-colors -mx-8 px-8">
              <span className="text-cyan">"{key}"</span>:{" "}
              {Array.isArray(value) ? (
                <>
                  <span className="text-fg">[</span>
                  <div className="pl-6 flex flex-wrap gap-x-4 gap-y-1">
                    {value.map((v, i) => (
                      <span key={i} className="text-green">
                        "{v}"{i < value.length - 1 ? "," : ""}
                      </span>
                    ))}
                  </div>
                  <span className="text-fg">]</span>
                  {idx < Object.keys(skills).length - 1 ? "," : ""}
                </>
              ) : (
                <>
                  <span className="text-yellow">"{value}"</span>
                  {idx < Object.keys(skills).length - 1 ? "," : ""}
                </>
              )}
            </div>
          ))}

          <p className="text-fg">{"}"}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-8 text-xs text-muted">
        <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
        <span>Ready to contribute to your next project...</span>
      </div>
    </div>
  );
}
