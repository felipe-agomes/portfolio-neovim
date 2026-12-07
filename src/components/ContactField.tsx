import type { JSX } from "react";
import type { LucideIcon } from "lucide-react";

interface ContactFieldProps {
  id: string;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  type?: "text" | "email";
  multiline?: boolean;
}

const inputClass =
  "bg-transparent border-none outline-none text-fg w-full text-sm font-mono placeholder-muted";

export function ContactField({
  id,
  label,
  placeholder,
  icon: Icon,
  type = "text",
  multiline = false,
}: ContactFieldProps): JSX.Element {
  return (
    <div className="group border-b border-line hover:border-accent transition-colors pb-2">
      <label
        htmlFor={id}
        className="text-[10px] font-bold text-muted uppercase tracking-wider block mb-1"
      >
        {label}
      </label>
      <div className={`flex ${multiline ? "items-start" : "items-center"} gap-3`}>
        <Icon className={`w-4 h-4 text-accent ${multiline ? "mt-1" : ""}`} />
        {multiline ? (
          <textarea
            id={id}
            rows={4}
            placeholder={placeholder}
            className={`${inputClass} resize-none`}
          />
        ) : (
          <input id={id} type={type} placeholder={placeholder} className={inputClass} />
        )}
      </div>
    </div>
  );
}
