import { useLocation, Link } from "react-router";
import { X, User, Briefcase, Settings, Mail } from "lucide-react";

const TABS = [
  {
    path: "/",
    label: "about_me.md",
    icon: <User className="w-3 h-3 text-[#7aa2f7]" />,
  },
  {
    path: "/projects",
    label: "portfolio.js",
    icon: <Briefcase className="w-3 h-3 text-[#e0af68]" />,
  },
  {
    path: "/skills",
    label: "skills.json",
    icon: <Settings className="w-3 h-3 text-[#9ece6a]" />,
  },
  {
    path: "/contact",
    label: "contact.sh",
    icon: <Mail className="w-3 h-3 text-[#ff9e64]" />,
  },
];

export function Tabline() {
  const location = useLocation();

  return (
    <div className="flex h-10 bg-[#16161e] border-b border-[#16161e] overflow-x-auto no-scrollbar">
      {TABS.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex items-center gap-2 px-4 py-2 text-xs border-r border-[#16161e] min-w-[120px] transition-colors ${
              isActive
                ? "bg-[#1a1b26] text-white border-b-2 border-b-[#7aa2f7]"
                : "text-[#565f89] hover:bg-[#24283b] hover:text-[#a9b1d6]"
            }`}
          >
            <span>{tab.icon}</span>
            <span className="truncate">{tab.label}</span>
            {isActive && (
              <X className="w-3 h-3 ml-auto text-[#565f89] hover:text-[#f7768e]" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
