import { Link, useLocation } from "react-router";
import {
  ChevronDown,
  Hash,
  Mail,
  User,
  Briefcase,
  Settings,
} from "lucide-react";

const FILE_TREE = [
  {
    id: "about",
    label: "about_me.md",
    path: "/",
    icon: <User className="w-4 h-4 text-[#7aa2f7]" />,
    type: "file",
  },
  {
    id: "projects",
    label: "projects/",
    type: "dir",
    children: [
      {
        id: "projects-list",
        label: "portfolio.js",
        path: "/projects",
        icon: <Briefcase className="w-4 h-4 text-[#e0af68]" />,
        type: "file",
      },
    ],
  },
  {
    id: "skills",
    label: "skills.json",
    path: "/skills",
    icon: <Settings className="w-4 h-4 text-[#9ece6a]" />,
    type: "file",
  },
  {
    id: "contact",
    label: "contact.sh",
    path: "/contact",
    icon: <Mail className="w-4 h-4 text-[#ff9e64]" />,
    type: "file",
  },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-[#222436] border-r border-[#16161e] flex flex-col h-full select-none overflow-y-auto">
      <div className="flex items-center justify-between p-2 px-3 text-[#565f89] uppercase text-xs font-bold tracking-wider">
        <span>Explorer</span>
      </div>

      <div className="flex-1 py-2">
        <div className="px-4 py-1 flex items-center gap-2 text-[#565f89] text-sm">
          <ChevronDown className="w-3 h-3" />
          <span className="truncate">~/portfolio</span>
        </div>

        <div className="pl-4">
          {FILE_TREE.map((item) => (
            <div key={item.id}>
              {item.type === "file" ? (
                <Link
                  to={item.path || "#"}
                  className={`flex items-center gap-2 px-4 py-1 text-sm transition-colors hover:bg-[#292e42] ${
                    location.pathname === item.path
                      ? "bg-[#33467c] text-white"
                      : "text-[#a9b1d6]"
                  }`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              ) : (
                <>
                  <div className="flex items-center gap-2 px-4 py-1 text-sm text-[#a9b1d6] cursor-default">
                    <ChevronDown className="w-3 h-3 text-[#565f89]" />
                    <span className="truncate font-bold">{item.label}</span>
                  </div>
                  <div className="pl-4">
                    {item.children?.map((child) => (
                      <Link
                        key={child.id}
                        to={child.path || "#"}
                        className={`flex items-center gap-2 px-4 py-1 text-sm transition-colors hover:bg-[#292e42] ${
                          location.pathname === child.path
                            ? "bg-[#33467c] text-white"
                            : "text-[#a9b1d6]"
                        }`}
                      >
                        <span className="flex-shrink-0">{child.icon}</span>
                        <span className="truncate">{child.label}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-[#24283b]">
        <div className="text-[10px] text-[#565f89] font-bold uppercase mb-2">
          Socials
        </div>
        <div className="space-y-1">
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> github/dev
          </a>
          <a
            href="#"
            className="flex items-center gap-2 text-xs text-[#a9b1d6] hover:text-[#7aa2f7]"
          >
            <Hash className="w-3 h-3" /> twitter/dev
          </a>
        </div>
      </div>
    </div>
  );
}
