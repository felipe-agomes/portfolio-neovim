import type { JSX } from "react";
import { Lock } from "lucide-react";

export function PrivateRepoBadge(): JSX.Element {
  return (
    <span
      title="Código em repositório privado"
      className="flex items-center gap-1 px-2 py-0.5 rounded border border-red/40 bg-red/10 text-[10px] text-red uppercase tracking-wider"
    >
      <Lock className="w-3 h-3" aria-hidden="true" />
      privado
    </span>
  );
}
