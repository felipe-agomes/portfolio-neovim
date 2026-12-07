import type { JSX } from "react";

type Tone = "accent" | "green" | "orange";

interface PageHeaderProps {
  title: string;
  badge: string;
  tone: Tone;
}

const TONES: Record<Tone, string> = {
  accent: "text-accent",
  green: "text-green",
  orange: "text-orange",
};

export function PageHeader({ title, badge, tone }: PageHeaderProps): JSX.Element {
  const color = TONES[tone];

  return (
    <div className="flex items-center gap-4 border-b border-line pb-4">
      <h1 className={`text-2xl font-bold ${color}`}>{title}</h1>
      <div className={`px-2 py-0.5 rounded text-[10px] font-bold bg-overlay ${color}`}>{badge}</div>
    </div>
  );
}
