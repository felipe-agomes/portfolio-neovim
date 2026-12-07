import type { JSX } from "react";
import { motion } from "motion/react";
import { env } from "../config/env";
import { profile } from "../lib/profile";

export function About(): JSX.Element {
  const location = `${profile.person.location.city}, ${profile.person.location.state}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-b border-line pb-4">
        <h1 className="text-2xl font-bold text-accent">About Me</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-badge text-accent">
          {env.appVersion}
        </div>
      </div>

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

        <p className="text-fg leading-relaxed">{profile.career.summary}</p>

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
