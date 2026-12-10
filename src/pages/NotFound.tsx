import type { JSX } from "react";
import { Link } from "react-router";
import { paths } from "../config/paths";

export function NotFound(): JSX.Element {
  return (
    <div className="h-full flex flex-col justify-center gap-6 font-mono text-sm">
      <div className="space-y-2">
        <p className="text-red font-bold">E484: Can&apos;t open file</p>
        <p className="text-muted">O caminho informado não existe neste portfólio.</p>
      </div>

      <div className="rounded-lg border border-line bg-deep p-4 space-y-2">
        <p className="text-fg">
          {">"} :e <span className="text-cyan">{paths.about}</span>
        </p>
        <Link to={paths.about} className="text-accent hover:text-cyan transition-colors">
          → abrir about_me.md
        </Link>
      </div>
    </div>
  );
}
