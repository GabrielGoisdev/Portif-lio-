"use client";

import { SpotlightCard } from "@/components/ui/spotlight-card";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiVercel,
} from "react-icons/si";
import { Cloud } from "lucide-react";

interface Skill {
  name: string;
  icon: ReactNode;
}

const skills: Record<string, Skill[]> = {
  Frontend: [
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "React", icon: <SiReact /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ],
  Backend: [
    { name: "Node.js", icon: <SiNodedotjs /> },
    { name: "Python", icon: <SiPython /> },
    { name: "FastAPI", icon: <SiFastapi /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
  ],
  Tools: [
    { name: "Git", icon: <SiGit /> },
    { name: "Docker", icon: <SiDocker /> },
    { name: "Vercel", icon: <SiVercel /> },
    { name: "AWS", icon: <Cloud size={15} /> },
  ],
};

export function Skills() {
  return (
    <SpotlightCard className="h-full">
      {/* Title comes in with the card */}
      <motion.h2
        className="text-2xl font-bold mb-6"
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
        }}
      >
        Skills
      </motion.h2>

      {/* Category blocks stagger in after the title */}
      <motion.div
        className="space-y-6"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
        }}
      >
        {Object.entries(skills).map(([category, items]) => (
          <motion.div
            key={category}
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3">
              {category}
            </h3>
            {/* Individual skill pills stagger inside each category */}
            <motion.div
              className="flex flex-wrap gap-2"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055 } },
              }}
            >
              {items.map((skill) => (
                <motion.span
                  key={skill.name}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] border border-white/[0.08] hover:bg-[#00E5FF]/[0.05] hover:border-[#00E5FF]/30 hover:text-[#00E5FF] rounded-lg text-sm font-medium transition-all duration-300"
                >
                  <span className="text-[15px] text-white/50">{skill.icon}</span>
                  {skill.name}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </SpotlightCard>
  );
}

