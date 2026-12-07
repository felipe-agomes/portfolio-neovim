import type { JSX } from "react";
import type { LucideIcon } from "lucide-react";

interface ItemIconProps {
  icon?: LucideIcon;
  className?: string;
}

export function ItemIcon({ icon: Icon, className = "w-4 h-4" }: ItemIconProps): JSX.Element | null {
  return Icon ? <Icon className={className} /> : null;
}
