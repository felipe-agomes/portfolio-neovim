import type { JSX } from "react";
import { PageHeader } from "../components/PageHeader";
import { app } from "../config/app";
import { skills, skillsStatus } from "../data/skills";

export function Skills(): JSX.Element {
  const entries = Object.entries(skills);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <PageHeader title="Skills" badge={`${app.projectPath}/skills.json`} tone="green" />

      <div className="bg-deep border border-line rounded-lg p-8 font-mono overflow-auto shadow-2xl">
        <div className="space-y-2">
          <p className="text-fg">{"{"}</p>

          {entries.map(([key, items]) => (
            <div key={key} className="pl-6 group hover:bg-line transition-colors -mx-8 px-8">
              <span className="text-cyan">"{key}"</span>: <span className="text-fg">[</span>
              <div className="pl-6 flex flex-wrap gap-x-4 gap-y-1">
                {items.map((item, index) => (
                  <span key={item} className="text-green">
                    "{item}"{index < items.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
              <span className="text-fg">],</span>
            </div>
          ))}

          <div className="pl-6 group hover:bg-line transition-colors -mx-8 px-8">
            <span className="text-cyan">"status"</span>:{" "}
            <span className="text-yellow">"{skillsStatus}"</span>
          </div>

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
