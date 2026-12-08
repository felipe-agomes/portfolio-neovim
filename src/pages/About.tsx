import type { JSX } from "react";
import { motion } from "motion/react";
import { PageHeader } from "../components/PageHeader";
import { env } from "../config/env";
import { profile } from "../lib/profile";

export function About(): JSX.Element {
  const location = `${profile.person.location.city}, ${profile.person.location.state}`;
  const workModels = profile.career.availability.work_models.join(" · ");
  const start =
    profile.career.availability.start === "immediate"
      ? "início imediato"
      : profile.career.availability.start;
  const availability = `/* disponível para: ${workModels} · ${start} */`;

  return (
    <div className="space-y-6">
      <PageHeader title="About Me" badge={env.appVersion} tone="accent" />

      <div className="space-y-4">
        <p className="text-fg leading-6">
          <span className="text-purple">const</span> <span className="text-cyan">developer</span> ={" "}
          {"{"}
        </p>
        <p className="text-fg pl-4 leading-6">
          <span className="text-cyan">name:</span>{" "}
          <span className="text-green">'{profile.person.name}'</span>,
        </p>
        <p className="text-fg pl-4 leading-6">
          <span className="text-cyan">role:</span>{" "}
          <span className="text-green">'{profile.career.headline}'</span>,
        </p>
        <p className="text-fg pl-4 leading-6">
          <span className="text-cyan">location:</span>{" "}
          <span className="text-green">'{location}'</span>,
        </p>
        <p className="text-fg leading-6">{"}"};</p>

        <p className="text-muted leading-6 italic">/* {profile.career.objectives} */</p>

        <p className="text-fg leading-relaxed">{profile.career.long_bio}</p>

        <p className="text-muted leading-6 italic">{availability}</p>

        <div className="flex items-center">
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-2.5 h-6 bg-fg ml-1"
          />
        </div>
      </div>
    </div>
  );
}
