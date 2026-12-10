import type { JSX } from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { paths } from "../config/paths";

export function RouteError(): JSX.Element {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "erro inesperado";

  return (
    <div className="h-screen w-full flex flex-col justify-center gap-6 bg-surface p-8 font-mono text-sm text-fg">
      <div className="space-y-2">
        <p className="text-red font-bold">E5108: Error executing lua</p>
        <p className="text-muted">{message}</p>
      </div>

      <Link to={paths.about} className="text-accent hover:text-cyan transition-colors">
        → voltar para about_me.md
      </Link>
    </div>
  );
}
