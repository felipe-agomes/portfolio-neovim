import type { JSX } from "react";
import { PageHeader } from "../components/PageHeader";
import { app } from "../config/app";
import { profile } from "../lib/profile";

export function Experience(): JSX.Element {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <PageHeader title="Experience" badge={`${app.projectPath}/experience.md`} tone="accent" />

      <div className="space-y-6">
        {profile.experience.map((item) => {
          const scaleStats = [
            item.scale.clients ? `${item.scale.clients} órgãos` : null,
            item.scale.employees ? `${item.scale.employees} colaboradores` : null,
            item.scale.largest_client
              ? `${item.scale.largest_client.active_employees.toLocaleString("pt-BR")} servidores ativos (${item.scale.largest_client.name})`
              : null,
          ].filter((value): value is string => value !== null);

          return (
            <article key={item.id} className="bg-deep border border-line rounded-lg p-6 space-y-4">
              <header className="space-y-1">
                <h2 className="text-accent font-bold">
                  {item.role} · {item.company}
                </h2>
                <p className="text-muted text-xs">
                  {item.start} — {item.end ?? "atual"} · {item.location} · {item.work_model}
                </p>
                <p className="text-fg text-sm">{item.company_description}</p>
                {scaleStats.length > 0 && (
                  <p className="text-yellow text-xs font-bold">{scaleStats.join(" · ")}</p>
                )}
              </header>

              <ul className="list-disc pl-5 space-y-1 text-sm text-fg">
                {item.achievements.map((achievement) => (
                  <li key={achievement.id} className="space-y-1">
                    <span>{achievement.text}</span>
                    {achievement.metrics?.after && (
                      <div className="text-yellow text-xs font-bold">
                        {achievement.metrics.before ? `${achievement.metrics.before} → ` : ""}
                        {achievement.metrics.after}
                      </div>
                    )}
                  </li>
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
          );
        })}
      </div>
    </div>
  );
}
