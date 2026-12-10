import type { JSX } from "react";
import { PageHeader } from "../components/PageHeader";
import { app } from "../config/app";
import { profile } from "../lib/profile";

export function Skills(): JSX.Element {
  const highlights = new Set(profile.highlightSkills);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <PageHeader title="Skills" badge={`${app.projectPath}/skills.json`} tone="green" />

      <div className="bg-deep border border-line rounded-lg p-8 font-mono overflow-auto shadow-2xl">
        <div className="space-y-2">
          <p className="text-fg">{"{"}</p>

          {profile.skills.map((group) => (
            <div
              key={group.id}
              data-testid={`skill-group-${group.id}`}
              className="pl-6 group hover:bg-line transition-colors"
            >
              <span className="text-cyan">"{group.id}"</span>: <span className="text-fg">[</span>
              <div className="pl-6 flex flex-wrap gap-x-4 gap-y-1">
                {group.items.map((item, index) => (
                  <span key={item} className={highlights.has(item) ? "text-yellow" : "text-green"}>
                    "{item}"{index < group.items.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
              <span className="text-fg">],</span>{" "}
              <span className="text-muted">{"// " + group.label}</span>
            </div>
          ))}

          <p className="text-fg">{"}"}</p>
        </div>
      </div>

      {profile.highlightSkills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>Destaques:</span>
          {profile.highlightSkills.map((skill) => (
            <span key={skill} className="px-2 py-0.5 rounded bg-overlay text-yellow">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
