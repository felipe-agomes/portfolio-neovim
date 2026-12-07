import type { JSX } from "react";
import { PageHeader } from "../components/PageHeader";
import { app } from "../config/app";
import { profile } from "../lib/profile";

export function Experience(): JSX.Element {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <PageHeader title="Experience" badge={`${app.projectPath}/experience.md`} tone="accent" />

      <div className="space-y-6">
        {profile.experience.map((item) => (
          <article key={item.id} className="bg-deep border border-line rounded-lg p-6 space-y-4">
            <header className="space-y-1">
              <h2 className="text-accent font-bold">
                {item.role} · {item.company}
              </h2>
              <p className="text-muted text-xs">
                {item.start} — {item.end ?? "atual"} · {item.location} · {item.work_model}
              </p>
              <p className="text-fg text-sm">{item.company_description}</p>
            </header>

            <ul className="list-disc pl-5 space-y-1 text-sm text-fg">
              {item.achievements.map((achievement) => (
                <li key={achievement.id}>{achievement.text}</li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-2 text-xs">
              {item.stack.map((tech) => (
                <li key={tech} className="px-2 py-0.5 rounded bg-overlay text-accent">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
