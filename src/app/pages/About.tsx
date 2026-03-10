import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { loadProfile } from "../../lib/profile";
import type { Profile } from "../../lib/types";

export function About() {
  const [profile, setProfile] = useState<Profile | undefined>();

  useEffect(() => {
    loadProfile().then(setProfile);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 border-b border-[#24283b] pb-4">
        <h1 className="text-2xl font-bold text-[#7aa2f7]">About Me</h1>
        <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#33467c] text-[#7aa2f7]">
          v1.2.0
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-[#a9b1d6] leading-6">
          <span className="text-[#bb9af7]">const</span>{" "}
          <span className="text-[#7dcfff]">developer</span> = {"{"}
        </p>
        <p className="text-[#a9b1d6] pl-4 leading-6">
          <span className="text-[#7dcfff]">name:</span>{" "}
          <span className="text-[#9ece6a]">{profile?.name}</span>,
        </p>
        <p className="text-[#a9b1d6] pl-4 leading-6">
          <span className="text-[#7dcfff]">role:</span>{" "}
          <span className="text-[#9ece6a]">'Full-stack Architect'</span>,
        </p>
        <p className="text-[#a9b1d6] pl-4 leading-6">
          <span className="text-[#7dcfff]">location:</span>{" "}
          <span className="text-[#9ece6a]">'San Francisco, CA'</span>,
        </p>
        <p className="text-[#a9b1d6] leading-6">{"}"};</p>

        <p className="text-[#565f89] leading-6 italic">
          /* High-performance web applications focused on scalability */
        </p>

        <p className="text-[#a9b1d6] leading-relaxed">
          Passionate about building efficient tools and crafting seamless user
          experiences. Currently obsessed with{" "}
          <span className="text-[#7aa2f7] underline decoration-dotted">
            Neovim
          </span>
          , Rust, and React.
        </p>

        <div className="flex items-center">
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-2.5 h-6 bg-[#a9b1d6] ml-1"
          />
        </div>
      </div>
    </div>
  );
}
